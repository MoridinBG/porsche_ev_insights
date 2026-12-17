import { vi } from 'vitest';
import type { SimulatedCar } from './fixtures';

type Answer = [status: number, body: unknown];

export interface PorscheRequest {
  method: string;
  url: URL;
  body?: any;
}

const HOUR = 3_600_000;
const functions = import.meta.glob<{ default: (req: unknown, res: unknown) => unknown }>(['../../api/porsche/**/*.{js,ts}', '!**/_*']);

const encode = (session: object) => Buffer.from(JSON.stringify(session)).toString('base64');
const createSession = (expiresIn = HOUR) => encode({ accessToken: 'T', refreshToken: 'R', expiresAt: Date.now() + expiresIn });

/** Saves a session in the browser, as a sign-in does. */
export function saveSession(expiresIn = HOUR) {
  localStorage.setItem('porsche_connect_session', createSession(expiresIn));
  localStorage.setItem('porsche_connect_expiry', String(Date.now() + expiresIn));
}

interface ApiCall {
  method?: string;
  query?: Record<string, string>;
  body?: unknown;
  sessionId?: string | null;
}

/** Calls one of our API functions, such as "command" or "vehicle/status", as the server does. */
export async function callApi(name: string, { method = 'GET', query = {}, body, sessionId = createSession() }: ApiCall = {}) {
  const path = `../../api/porsche/${name.replace('vehicle/', 'vehicle/[vin]/')}`;
  const load = functions[`${path}.ts`] ?? functions[`${path}.js`];
  if (!load) throw new Error(`Unknown function: ${name}`);
  const out: { status: number; body?: any } = { status: 200 };
  const res = {
    setHeader() {}, end() {},
    status(code: number) { out.status = code; return res; },
    json(data: unknown) { out.body = data === undefined ? undefined : JSON.parse(JSON.stringify(data)); return res; }
  };
  const { default: handler } = await load();
  await handler({ method, query, body: body ?? {}, headers: { 'x-session-id': sessionId ?? undefined } }, res);
  return out;
}

function answerOurApi(url: URL, init: RequestInit) {
  const name = url.pathname.replace('/api/porsche/', '').replace(/^vehicle\/([^/]+)\//, (_, vin) => { url.searchParams.set('vin', vin); return 'vehicle/'; });
  return callApi(name, {
    method: init.method,
    query: Object.fromEntries(url.searchParams),
    body: init.body ? JSON.parse(String(init.body)) : undefined,
    sessionId: new Headers(init.headers).get('x-session-id')
  }).then(({ status, body }): Answer => [status, body]);
}

/** What Porsche answers when nothing special happens. It leaves out every name that the car does not have. */
function getUsualAnswer({ url, body }: PorscheRequest, cars: SimulatedCar[]): Answer {
  if (url.pathname.endsWith('/oauth/token')) return [200, { access_token: 'T2', refresh_token: 'R2', expires_in: 3600 }];
  if (url.pathname.endsWith('/vehicles')) return [200, cars.map(car => car.vehicle)];
  const car = cars.find(({ vehicle }) => url.pathname.includes(vehicle.vin));
  if (!car) return [404, {}];
  if (url.pathname.endsWith('/pictures')) return [200, []];
  if (body?.key === 'SPIN_CHALLENGE') return [200, { data: { challenge: 'abcd' } }];
  if (url.pathname.includes('/commands')) return [200, { status: { id: 'c1', result: 'PERFORMED' } }];
  const pick = (names: string[], known: Record<string, unknown> = {}) => names.filter(name => name in known);
  return [200, {
    ...car.vehicle,
    measurements: pick(url.searchParams.getAll('mf'), car.values).map(key => ({ key, status: { isEnabled: true }, value: car.values[key] })),
    commands: pick(url.searchParams.getAll('cf'), car.commands).map(key => ({ key, status: { isEnabled: true }, metadata: car.commands![key] }))
  }];
}

/**
 * Replaces the network. Requests of the browser reach our real API functions. Requests to other servers are recorded and get the usual answer,
 * unless respond returns another one or throws.
 */
export function simulatePorsche(cars: SimulatedCar[] = [], respond: (request: PorscheRequest) => Answer | undefined | Promise<Answer | undefined> = () => undefined) {
  const requests: PorscheRequest[] = [];
  vi.stubGlobal('fetch', async (address: string, init: RequestInit = {}) => {
    const url = new URL(address, 'http://localhost');
    let answer: Answer;
    if (url.hostname === 'localhost') {
      answer = await answerOurApi(url, init);
    } else {
      const isJson = new Headers(init.headers).get('content-type') === 'application/json';
      const request = { method: init.method ?? 'GET', url, ...(isJson && { body: JSON.parse(String(init.body)) }) };
      requests.push(request);
      answer = await respond(request) ?? getUsualAnswer(request, cars);
    }
    return new Response(JSON.stringify(answer[1]), { status: answer[0], headers: { 'content-type': 'application/json' } });
  });
  return {
    requests,
    /** Content of the commands that Porsche received. */
    get commands() { return requests.filter(({ method, url }) => method === 'POST' && url.pathname.endsWith('/commands')).map(({ body }) => body); }
  };
}
