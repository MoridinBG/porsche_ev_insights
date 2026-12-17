// Container server: the built app and the functions from /api on one port.
// It keeps no data. The Porsche session stays in the browser.
import express from 'express';
import { fileURLToPath } from 'node:url';
import { addFunctions } from './functions.ts';

const PORT = Number(process.env.PORT) || 3000;
const DIST = fileURLToPath(new URL('../dist', import.meta.url));

// The browser may contact only these addresses. Without an entry here, a new one works on Vercel but fails in the container.
const CSP = [
  "default-src 'self'",
  "connect-src 'self' https://nominatim.openstreetmap.org", // Address search
  "img-src 'self' data: blob: https://*.porsche.com https://*.porsche.digital", // Photos of the car
  "style-src 'self' 'unsafe-inline'",
  'frame-src https://www.openstreetmap.org', // Map
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"
].join('; ');

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});
app.use('/api', (req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });
await addFunctions(app);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
app.use(express.static(DIST));
app.get('/{*path}', (req, res) => res.sendFile('index.html', { root: DIST }));
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
