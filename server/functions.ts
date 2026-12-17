// Runs the functions from /api in Express, as Vercel does. Used by the development server and the container.
import express, { type Express } from 'express';
import { readdirSync } from 'node:fs';
import type { ApiRequest, ApiResponse } from '../api/porsche/_utils.ts';

type ApiFunction = (req: ApiRequest, res: ApiResponse) => unknown;

const API_DIR = new URL('../api/porsche/', import.meta.url);

/** Adds every function of a folder. Files that start with "_" are shared code, not functions. */
async function addFolder(app: Express, folder: string, route: string) {
  const dir = new URL(folder, API_DIR);
  for (const file of readdirSync(dir).filter(name => name.endsWith('.ts') && !name.startsWith('_'))) {
    const { default: run }: { default: ApiFunction } = await import(new URL(file, dir).href);
    app.all(`${route}/${file.slice(0, -3)}`, ({ method, headers, body, query, params }, res) =>
      run({ method, headers, body, query: { ...query, ...params } as ApiRequest['query'] }, res));
  }
}

export async function addFunctions(app: Express) {
  app.use(express.json());
  await addFolder(app, './', '/api/porsche');
  await addFolder(app, './vehicle/[vin]/', '/api/porsche/vehicle/:vin');
}
