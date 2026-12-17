// Development server: runs the functions from /api without Vercel, at http://localhost:3001.
// It keeps no data. The Porsche session stays in the browser, as in production.
import express from 'express';
import { readdirSync } from 'node:fs';

const PORT = process.env.PORT || 3001;
const API_DIR = new URL('../api/porsche/', import.meta.url);

const app = express();
app.use(express.json());

/** Adds every function of a folder. Files that start with "_" are shared code, not functions. */
async function addFunctions(folder, route) {
  const dir = new URL(folder, API_DIR);
  for (const file of readdirSync(dir).filter(f => f.endsWith('.js') && !f.startsWith('_'))) {
    const { default: handler } = await import(new URL(file, dir));
    app.all(`${route}/${file.slice(0, -3)}`, (req, res) => {
      req.body ??= {}; // Express 5 leaves it undefined when a request has no body
      // Express 5 builds req.query again on every read, so replace the property itself
      Object.defineProperty(req, 'query', { value: { ...req.query, ...req.params } });
      return handler(req, res);
    });
  }
}
await addFunctions('./', '/api/porsche');
await addFunctions('./vehicle/[vin]/', '/api/porsche/vehicle/:vin');

// Only this computer can connect. Set HOST=0.0.0.0 to test from a phone.
const HOST = process.env.HOST || '127.0.0.1';
app.listen(PORT, HOST, () => console.log(`API ready at http://${HOST}:${PORT}/api/porsche`));
