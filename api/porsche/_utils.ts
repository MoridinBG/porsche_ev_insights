/** Shared code of the API functions. The server keeps no session: the browser sends it with every request. */
const { env } = process;

/** The client of the My Porsche app. Environment variables can replace it, to test a newer one without code changes. */
export const CONFIG = {
  API_BASE_URL: 'https://api.ppa.porsche.com/app',
  X_CLIENT_ID: env.PORSCHE_X_CLIENT_ID || '41843fb4-691d-4970-85c7-2673e8ecef40',
  USER_AGENT: env.PORSCHE_USER_AGENT || 'de.porsche.one/21.26.46-row+195601 (android)',
  AUTHORIZATION_SERVER: 'identity.porsche.com',
  CLIENT_ID: env.PORSCHE_CLIENT_ID || 'XhygisuebbrqQ80byOuU5VncxLIm8E6H',
  REDIRECT_URI: 'https://security.porsche.com/auth/en-GB/app/callback',
  SCOPES: env.PORSCHE_SCOPES?.split(' ') || [
    'openid', 'profile', 'email', 'offline_access', 'mbb', 'ssodb',
    'badge', 'vin', 'dealers', 'cars', 'charging', 'manageCharging',
    'plugAndCharge', 'climatisation', 'manageClimatisation',
    'pid:user_profile.porscheid:read', 'pid:user_profile.vehicles:read'
  ]
};

/** The parts of a request that Vercel and our Express server both give to a function. */
export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  query: Record<string, string | undefined>;
  /** Not checked yet */
  body?: unknown;
}

export interface ApiResponse {
  setHeader(name: string, value: string): unknown;
  status(code: number): ApiResponse;
  json(data: unknown): unknown;
  end(): unknown;
}

export type Result<T = unknown> = { data: T } | { error: string; status: number };

export interface Session {
  accessToken: string;
  refreshToken: string;
  /** Time in ms */
  expiresAt: number;
  email?: string;
}

/** What Porsche sends after a sign-in or a refresh. A refresh can leave the refresh token as it was. */
export interface Tokens {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
}

/** Text that the browser keeps and sends back. Returns null when it is damaged. */
export function decodeSessionData<T = Session>(encoded: unknown): T | null {
  try {
    return JSON.parse(Buffer.from(String(encoded), 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

export const encodeSessionData = (data: object) => Buffer.from(JSON.stringify(data)).toString('base64');

/** The answer of a sign-in and of a refresh. */
export const createSessionAnswer = ({ access_token, refresh_token, expires_in }: Tokens, email?: string) => ({
  sessionId: encodeSessionData({ accessToken: access_token, refreshToken: refresh_token, expiresAt: Date.now() + expires_in * 1000, email }),
  expiresIn: expires_in
});

/** Creates a function that accepts only these methods. Every function starts with this, because browsers ask for permission first (CORS). */
export function withMethods(methods: string[], run: (req: ApiRequest, res: ApiResponse) => unknown) {
  return function handler(req: ApiRequest, res: ApiResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-session-id');
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (!methods.includes(req.method ?? '')) return res.status(405).json({ error: 'Method not allowed' });
    return run(req, res);
  };
}

const EXPIRES_SOON_MS = 60_000;

/** Creates a function that needs a valid session. */
export function withSession(methods: string[], errorMessage: string, run: (session: Session, req: ApiRequest) => Promise<Result>) {
  return withMethods(methods, async (req, res) => {
    const encoded = req.headers['x-session-id'];
    const session = encoded ? decodeSessionData(encoded) : null;
    if (!session) return res.status(401).json({ error: encoded ? 'Invalid session' : 'Unauthorized' });
    if (Date.now() > session.expiresAt - EXPIRES_SOON_MS) return res.status(401).json({ error: 'Token expired' });

    try {
      const result = await run(session, req);
      if ('error' in result) return res.status(result.status).json({ error: result.error });
      res.json(result.data);
    } catch (error) {
      console.error(`${errorMessage}:`, error instanceof Error ? error.message : error);
      res.status(500).json({ error: errorMessage });
    }
  });
}

/** Sends a request to Porsche: POST when there is a body, otherwise GET. */
export async function porscheApiRequest<T = unknown>(session: Session, endpoint: string, body?: object): Promise<Result<T>> {
  const response = await fetch(`${CONFIG.API_BASE_URL}${endpoint}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Authorization': `Bearer ${session.accessToken}`,
      'User-Agent': CONFIG.USER_AGENT,
      'x-client-id': CONFIG.X_CLIENT_ID,
      ...(body && { 'Content-Type': 'application/json' })
    },
    body: body && JSON.stringify(body)
  });
  if (!response.ok) {
    // Log only the codes: the path contains the VIN, and the texts can contain more
    const answer: Record<string, string> | null = await response.json().catch(() => null);
    const codes = ['errorCode', 'titleCode', 'messageCode'].map(name => answer?.[name]).filter(code => /^[\w.-]{1,80}$/.test(code ?? ''));
    console.error('Porsche API answered', response.status, ...codes);
    return { error: 'Porsche request failed', status: response.status };
  }
  return { data: await response.json() as T };
}

/**
 * Creates a function for one car.
 * @param methods - Methods that the browser may use
 * @param errorMessage - Text for the browser when something unexpected happens
 */
export function withVehicle(methods: string[], errorMessage: string, run: (session: Session, vin: string, req: ApiRequest) => Promise<Result>) {
  return withSession(methods, errorMessage, async (session, req) => {
    // The VIN becomes part of the Porsche address, so accept nothing else
    const { vin = '' } = req.query;
    return /^[A-Za-z0-9]{17}$/.test(vin) ? run(session, vin, req) : { error: 'Valid VIN required', status: 400 };
  });
}

/**
 * Creates a function that passes on one Porsche answer.
 * @param errorMessage - Text for the browser when the request fails
 * @param path - Added to the Porsche address of the car
 * @param method - Method that the browser must use. The request to Porsche is always GET.
 */
export function vehicleHandler(errorMessage: string, path: string | (() => string), method = 'GET') {
  return withVehicle([method], errorMessage, async (session, vin) => {
    const result = await porscheApiRequest(session, `/connect/v1/vehicles/${vin}${typeof path === 'function' ? path() : path}`);
    return 'error' in result ? { ...result, error: errorMessage } : result;
  });
}
