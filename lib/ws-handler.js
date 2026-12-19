// WebSocket protocol between claude-shim.js and the server.
// client -> server: hello{clientId} join{room} presence{room,p} leave{room} subGift{to} unsubGift{to} ping
// server -> client: peers{room,peers} gift{to,doc} pong
import { limiter } from './limit.js';

const MAX_MSG = 8 * 1024;
const str = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= max;

export function attachWs(wss, { bus, rooms, tickMs = 500 }) {
  const timer = setInterval(() => rooms.tick(), tickMs);
  timer.unref?.();
  wss.on('close', () => clearInterval(timer));

  wss.on('connection', (ws) => {
    let id = null;
    const joined = new Set(), gifts = new Map();
    const tooFast = limiter(60, 1000);
    const send = (m) => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); };
    const client = () => ({ id, send });

    ws.on('message', (raw) => {
      if (raw.length > MAX_MSG || !tooFast('m')) return;
      let m; try { m = JSON.parse(raw); } catch { return; }
      if (!m || typeof m !== 'object') return;
      if (m.t === 'ping') return send({ t: 'pong' });
      if (m.t === 'hello') { if (!id && str(m.clientId, 64)) id = m.clientId; return; }
      if (!id) return;
      if (m.t === 'join' && str(m.room, 200)) { joined.add(m.room); rooms.join(m.room, client()); }
      else if (m.t === 'presence' && joined.has(m.room)) rooms.presence(m.room, id, m.p && typeof m.p === 'object' ? m.p : null);
      else if (m.t === 'leave' && joined.delete(m.room)) rooms.leave(m.room, id, send);
      else if (m.t === 'subGift' && str(m.to, 200) && !gifts.has(m.to)) {
        gifts.set(m.to, bus.subscribe('gift:' + m.to, (doc) => send({ t: 'gift', to: m.to, doc })));
      } else if (m.t === 'unsubGift' && gifts.has(m.to)) { gifts.get(m.to)(); gifts.delete(m.to); }
    });

    ws.on('close', () => {
      if (id) rooms.drop(id, send);
      for (const u of gifts.values()) u();
    });
  });
}
