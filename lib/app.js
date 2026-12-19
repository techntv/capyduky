// The REST API (/api/db, /api/login) as an Express app with helmet. Responses are byte-identical to the
// pre-Express server (test/fixtures/api-golden.json): same body parsing, status codes, bodies and headers.
import express from 'express';
import helmet from 'helmet';
import { Bad } from './validate.js';
import { handleDb, handleLogin } from './api.js';

const MAX_BODY = 80 * 1024;

// Any content type, empty body = {}, bad JSON = 400, over 80 KB = 413. Vercel may hand over a parsed body.
export async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
    return parse(String(req.body));
  }
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw new Bad('too big', 413); chunks.push(c); }
  return parse(Buffer.concat(chunks).toString('utf8'));
}
const parse = (s) => { try { return JSON.parse(s || '{}'); } catch { throw new Bad('bad json'); } };

// Vercel sets x-forwarded-for itself (a client can't spoof it there); locally it's the socket address
export const ipOf = (req) => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

// plain Node writes: Express's res.set/res.send would add '; charset=utf-8' (and an ETag) to the response
const reply = (res, status, obj) => { res.statusCode = status; res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(JSON.stringify(obj)); };

export function createApp({ store, bus }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('etag', false);
  // CSP and Referrer-Policy come from vercel.json for every response; helmet adds the rest (HSTS, frame, COOP/CORP…)
  app.use(helmet({ contentSecurityPolicy: false, referrerPolicy: false }));
  const handle = (fn) => async (req, res, next) => {
    try { reply(res, 200, await fn(await readJson(req), { store, bus, ip: ipOf(req) })); } catch (e) { next(e); }
  };
  app.post('/api/db', handle(handleDb));
  app.post('/api/login', handle(handleLogin));
  app.use((req, res) => reply(res, 405, { error: 'POST only' }));
  app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
    if (err instanceof Bad) return reply(res, err.status, { error: err.message });
    console.error(err);
    reply(res, 500, { error: 'server error' });
  });
  return app;
}
