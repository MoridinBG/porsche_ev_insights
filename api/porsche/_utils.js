/**
 * Shared utilities for Porsche Connect API routes
 * STATELESS: Session data is encoded/decoded from client requests
 */

// Porsche Connect API configuration (updated to match current mobile app flow)
// Environment variables can override the client, to test a newer one without code changes.
const env = globalThis.process?.env ?? {};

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

// Decode session data from client
export function decodeSessionData(encoded) {
  try {
    return JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

// Encode session data to send to client
export function encodeSessionData(data) {
  return Buffer.from(JSON.stringify(data)).toString('base64');
}

// Set CORS headers
export function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-session-id');
}

// Get session from request header and validate
export function getSession(req) {
  const sessionId = req.headers['x-session-id'];
  if (!sessionId) {
    return { error: 'Unauthorized', status: 401 };
  }

  const session = decodeSessionData(sessionId);
  if (!session) {
    return { error: 'Invalid session', status: 401 };
  }

  // Check if token is expired (with 60s buffer)
  if (Date.now() > session.expiresAt - 60000) {
    return { error: 'Token expired', needsRefresh: true, status: 401 };
  }

  return { session };
}

/** Sends a request to Porsche: POST when there is a body, otherwise GET. Returns { data } or { error, status }. */
export async function porscheApiRequest(session, endpoint, body) {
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
    const body = await response.json().catch(() => null);
    const codes = ['errorCode', 'titleCode', 'messageCode'].map(name => body?.[name]).filter(code => /^[\w.-]{1,80}$/.test(code ?? ''));
    console.error('Porsche API answered', response.status, ...codes);
    return { error: 'Porsche request failed', status: response.status };
  }
  return { data: await response.json() };
}

/**
 * Creates a function for one car. It checks the method, the session and the VIN.
 * @param {string[]} methods - Methods that the browser may use
 * @param {string} errorMessage - Text for the browser when something unexpected happens
 * @param {(session, vin: string, req) => Promise<{data} | {error, status}>} run
 */
export function withVehicle(methods, errorMessage, run) {
  return async function handler(req, res) {
    setCorsHeaders(res);
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (!methods.includes(req.method)) return res.status(405).json({ error: 'Method not allowed' });

    const { session, error, status, needsRefresh } = getSession(req);
    if (error) return res.status(status).json({ error, needsRefresh });

    // The VIN becomes part of the Porsche address, so accept nothing else
    const { vin } = req.query;
    if (!/^[A-Za-z0-9]{17}$/.test(vin || '')) return res.status(400).json({ error: 'Valid VIN required' });

    try {
      const result = await run(session, vin, req);
      if (result.error) return res.status(result.status).json({ error: result.error });
      res.json(result.data);
    } catch (error) {
      console.error(`${errorMessage}:`, error.message);
      res.status(500).json({ error: errorMessage });
    }
  };
}

/**
 * Creates a function that passes on one Porsche answer.
 * @param {string} errorMessage - Text for the browser when the request fails
 * @param {string | (() => string)} path - Added to the Porsche address of the car
 * @param {string} method - Method that the browser must use. The request to Porsche is always GET.
 */
export function vehicleHandler(errorMessage, path, method = 'GET') {
  return withVehicle([method], errorMessage, async (session, vin) => {
    const result = await porscheApiRequest(session, `/connect/v1/vehicles/${vin}${typeof path === 'function' ? path() : path}`);
    return result.error ? { ...result, error: errorMessage } : result;
  });
}
