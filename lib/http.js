import { Bad } from './validate.js';

const MAX_BODY = 80 * 1024;

export async function readJson(req) {
  // Vercel may have parsed the body already; the dev server hands us the raw stream
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
    return parse(String(req.body));
  }
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw new Bad('too big', 413); chunks.push(c); }
  return parse(Buffer.concat(chunks).toString('utf8'));
}
const parse = (s) => { try { return JSON.parse(s || '{}'); } catch { throw new Bad('bad json'); } };

export const ipOf = (req) => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

// wraps a handler(body, ctx) into a Node (req, res) function
export function route(fn, deps) {
  return async (req, res) => {
    const reply = (status, obj) => { res.statusCode = status; res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(JSON.stringify(obj)); };
    if (req.method !== 'POST') return reply(405, { error: 'POST only' });
    try {
      const ip = ipOf(req);
      const client = String(req.headers['x-client'] || '').slice(0, 64);
      reply(200, await fn(await readJson(req), { ...deps(), ip, key: ip + '|' + client }));
    } catch (e) {
      if (!(e instanceof Bad)) console.error(e);
      reply(e instanceof Bad ? e.status : 500, { error: e instanceof Bad ? e.message : 'server error' });
    }
  };
}
