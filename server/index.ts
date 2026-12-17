// Development server: runs the functions from /api without Vercel, at http://localhost:3001.
// It keeps no data. The Porsche session stays in the browser, as in production.
import express from 'express';
import { addFunctions } from './functions.ts';

const PORT = Number(process.env.PORT) || 3001;
const app = express();
await addFunctions(app);

// Only this computer can connect. Set HOST=0.0.0.0 to test from a phone.
const HOST = process.env.HOST || '127.0.0.1';
app.listen(PORT, HOST, () => console.log(`API ready at http://${HOST}:${PORT}/api/porsche`));
