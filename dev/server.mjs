// Local dev: static public/ + /api/db + /api/login + WebSocket /api/ws on one port, in-memory store unless env vars are set.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { route } from '../lib/http.js';
import { handleDb, handleLogin } from '../lib/api.js';
import { attachWs } from '../lib/ws-handler.js';
import { createRooms } from '../lib/rooms.js';

const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json' };
// same security headers as production (the catch-all rule in vercel.json), so local testing hits the same CSP
const SECURITY = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8')).headers.find((h) => h.source === '/(.*)')?.headers || [];

export async function startDev({ port = 0, store, bus, roomOpts = {}, tickMs } = {}) {
  if (!store || !bus) {
    const env = await import('../lib/env.js');
    store ||= env.store; bus ||= env.bus;
  }
  const rooms = createRooms({ bus, ...roomOpts });
  const deps = () => ({ store, bus });
  const db = route(handleDb, deps), login = route(handleLogin, deps);
  const server = http.createServer(async (req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    for (const h of SECURITY) res.setHeader(h.key, h.value);
    if (path === '/api/db') return db(req, res);
    if (path === '/api/login') return login(req, res);
    const file = normalize(join(PUBLIC, path === '/' ? 'index.html' : path));
    if (!file.startsWith(PUBLIC)) { res.statusCode = 403; return res.end(); }
    try {
      const body = await readFile(file);
      res.setHeader('content-type', TYPES[extname(file)] || 'application/octet-stream');
      res.end(body);
    } catch { res.statusCode = 404; res.end('not found'); }
  });
  await new Promise((r, j) => { server.once('error', j); server.listen(port, r); }); // before ws attaches, or ws rethrows a busy port as a crash
  const wss = new WebSocketServer({ server, path: '/api/ws' });
  attachWs(wss, { bus, rooms, tickMs });
  return { server, wss, rooms, port: server.address().port, close: () => new Promise((r) => { wss.clients.forEach((c) => c.terminate()); wss.close(); server.close(r); server.closeAllConnections?.(); }) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const want = Number(process.env.PORT) || 3000;
  try {
    const { port } = await startDev({ port: want });
    console.log(`Capybara Du Ký dev server: http://localhost:${port}`);
  } catch (e) {
    if (e.code !== 'EADDRINUSE') throw e;
    console.error(`Port ${want} is already in use. Stop the other server, or run: PORT=${want + 1} npm run dev`);
    process.exit(1);
  }
}
