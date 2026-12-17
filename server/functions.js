// Runs the functions from /api in Express, as Vercel does. Used by the development server and the container.
import express from 'express';
import { readdirSync } from 'node:fs';

const API_DIR = new URL('../api/porsche/', import.meta.url);

/** Adds every function of a folder. Files that start with "_" are shared code, not functions. */
async function addFolder(app, folder, route) {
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

export async function addFunctions(app) {
  app.use(express.json());
  await addFolder(app, './', '/api/porsche');
  await addFolder(app, './vehicle/[vin]/', '/api/porsche/vehicle/:vin');
}
