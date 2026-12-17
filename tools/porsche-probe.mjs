#!/usr/bin/env node
// Finds out which Porsche Connect data a real car returns.
// Read-only: it sends GET requests only, never sends a command and never wakes the car.
//
//   node tools/porsche-probe.mjs login    Log in and save the session
//   node tools/porsche-probe.mjs report   Query every known field and write the reports
//   node tools/porsche-probe.mjs logout   Delete the session and the reports
//
// PROBE_DIR sets the output folder. CAPTCHA_HOST sets the address that serves a captcha image.

import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { sanitize } from './sanitize.mjs';

// The client of the current My Porsche app. It must be set before the API modules load.
process.env.PORSCHE_CLIENT_ID ??= 'XhygisuebbrqQ80byOuU5VncxLIm8E6H';
process.env.PORSCHE_X_CLIENT_ID ??= '41843fb4-691d-4970-85c7-2673e8ecef40';
process.env.PORSCHE_USER_AGENT ??= 'de.porsche.one/21.26.46-row+195601 (android)';
process.env.PORSCHE_SCOPES ??= 'openid profile email offline_access mbb ssodb badge vin dealers cars charging '
  + 'manageCharging plugAndCharge climatisation manageClimatisation '
  + 'pid:user_profile.porscheid:read pid:user_profile.vehicles:read';

const { CONFIG, decodeSessionData } = await import('../api/porsche/_utils.js');
const { default: loginHandler } = await import('../api/porsche/login.js');
const { default: refreshHandler } = await import('../api/porsche/refresh.js');

const DIR = process.env.PROBE_DIR || path.join(os.homedir(), '.config', 'porsche-probe');
const file = (name) => path.join(DIR, name);
const save = (name, text) => fs.writeFileSync(file(name), text, { mode: 0o600 });
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Names come from pyporscheconnectapi, plus the older ones that this app requests.
const { MEASUREMENTS, COMMANDS } = JSON.parse(
  fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'porsche-fields.json'), 'utf8'));

async function callHandler(handler, body) {
  const result = { status: 200 };
  const res = {
    setHeader() {}, end() {},
    status(code) { result.status = code; return res; },
    json(data) { result.data = data; return res; }
  };
  const log = console.log;
  console.log = () => {}; // The handler logs the email address
  try { await handler({ method: 'POST', body }, res); } finally { console.log = log; }
  return result;
}

async function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try { return await rl.question(question); } finally { rl.close(); }
}

// Reads the keys directly, because readline would show the password
function askHidden(question) {
  const { stdin, stdout } = process;
  stdout.write(question);
  stdin.setRawMode(true);
  stdin.setEncoding('utf8');
  stdin.resume();
  return new Promise((resolve, reject) => {
    let text = '';
    const finish = (done, value) => {
      stdin.off('data', onData);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write('\n');
      done(value);
    };
    const onData = (chunk) => {
      // Terminals can wrap pasted text in these markers
      for (const char of chunk.replace(/\x1b\[20[01]~/g, '')) {
        if (char === '\r' || char === '\n') return finish(resolve, text);
        if (char === '\x03' || char === '\x04') return finish(reject, new Error('Cancelled.'));
        if (char === '\x7f' || char === '\b') text = [...text].slice(0, -1).join('');
        else if (char >= ' ') text += char;
      }
    };
    stdin.on('data', onData);
  });
}

async function showCaptcha(image) {
  const match = image.match(/^data:([\w/+.-]+);base64,(.+)$/s);
  if (!match) { console.log('Captcha image:', image); return () => {}; }
  const route = `/${crypto.randomBytes(12).toString('hex')}`;
  const server = http.createServer((req, res) => {
    if (req.url !== route) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': match[1], 'Cache-Control': 'no-store', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:" });
    res.end(Buffer.from(match[2], 'base64'));
  });
  const host = process.env.CAPTCHA_HOST || '127.0.0.1';
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, host, resolve); });
  console.log(`\nPorsche asks for a captcha. Open this page:\n  http://${host}:${server.address().port}${route}\n`);
  return () => { server.close(); server.closeAllConnections(); };
}

async function login() {
  if (!process.stdin.isTTY) throw new Error('Run the login in a real terminal, so that the password stays hidden.');
  const email = (await ask('Porsche ID email: ')).trim();
  const password = await askHidden('Password (hidden): ');
  let result = await callHandler(loginHandler, { email, password });
  for (let i = 0; result.data?.captchaRequired && i < 3; i++) {
    const close = await showCaptcha(result.data.captchaImage);
    const captchaCode = (await ask('Captcha text: ')).trim();
    close();
    result = await callHandler(loginHandler, { email, password, captchaCode, captchaSession: result.data.captchaSession });
  }
  if (!result.data?.sessionId) throw new Error(result.data?.error || `Login failed (${result.status})`);
  save('session', result.data.sessionId);
  console.log('Logged in. The password was not saved.');
}

async function getSession() {
  if (!fs.existsSync(file('session'))) throw new Error('Log in first.');
  let encoded = fs.readFileSync(file('session'), 'utf8');
  if (decodeSessionData(encoded).expiresAt < Date.now() + 300000) {
    const result = await callHandler(refreshHandler, { sessionId: encoded });
    if (!result.data?.sessionId) throw new Error(`Could not renew the session (${result.status}). Log in again.`);
    encoded = result.data.sessionId;
    save('session', encoded);
  }
  return decodeSessionData(encoded);
}

async function report() {
  const { accessToken } = await getSession();
  const get = async (endpoint) => {
    await sleep(700);
    const response = await fetch(`${CONFIG.API_BASE_URL}/connect/v1/vehicles${endpoint}`, {
      headers: { Authorization: `Bearer ${accessToken}`, 'User-Agent': CONFIG.USER_AGENT, 'x-client-id': CONFIG.X_CLIENT_ID },
      signal: AbortSignal.timeout(90000)
    });
    const text = await response.text();
    let body;
    try { body = JSON.parse(text); } catch { body = text.slice(0, 500); }
    if (response.status === 429) throw new Error('Porsche limits the requests. Try again later.');
    return { status: response.status, body };
  };

  const list = await get('');
  if (list.status !== 200) throw new Error(`Porsche refused the car list (${list.status}).`);
  const raw = { createdAt: new Date().toISOString(), cars: [] };

  for (const vehicle of list.body) {
    const car = { vehicle, measurements: {}, commands: {}, missing: [], failed: [], endpoints: {} };
    const query = async (names, param, target, field) => {
      const { status, body } = await get(`/${vehicle.vin}?${names.map(name => `${param}=${name}`).join('&')}`);
      if (status !== 200) {
        if (names.length === 1) { car.failed.push({ name: names[0], status }); return; }
        // One unknown name can reject the whole request, so narrow it down
        const half = Math.ceil(names.length / 2);
        await query(names.slice(0, half), param, target, field);
        await query(names.slice(half), param, target, field);
        return;
      }
      for (const item of body[field] || []) target[item.key] = item;
      car.missing.push(...names.filter(name => !target[name]));
    };
    for (let i = 0; i < MEASUREMENTS.length; i += 25) await query(MEASUREMENTS.slice(i, i + 25), 'mf', car.measurements, 'measurements');
    for (let i = 0; i < COMMANDS.length; i += 25) await query(COMMANDS.slice(i, i + 25), 'cf', car.commands, 'commands');
    for (const endpoint of ['capabilities', 'pictures']) car.endpoints[endpoint] = await get(`/${vehicle.vin}/${endpoint}`);
    raw.cars.push(car);
    const on = (items) => Object.values(items).filter(item => item.status?.isEnabled).length;
    console.log(`Car ${raw.cars.length}: ${on(car.measurements)} of ${MEASUREMENTS.length} fields and ${on(car.commands)} of ${COMMANDS.length} commands are available.`);
  }

  save('raw.json', JSON.stringify(raw, null, 2));
  save('report.json', JSON.stringify(sanitize(raw), null, 2));
  console.log(`Private data:      ${file('raw.json')}\nCleaned report:    ${file('report.json')}`);
}

function logout() {
  for (const name of ['session', 'raw.json', 'report.json']) fs.rmSync(file(name), { force: true });
  console.log('Deleted the session and the reports.');
}

const action = { login, report, logout }[process.argv[2]];
if (!action) {
  console.log('Use: porsche-probe.mjs login | report | logout');
  process.exit(1);
}
fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });
try { await action(); } catch (error) { console.error('Error:', error.message); process.exitCode = 1; }
