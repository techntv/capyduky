// Test helper: a fake "browser" (vm context) that runs the real claude-shim.js, optionally plus the game's
// real account methods pulled out of src/game/Component.js. Timers run `speed` times faster.
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const SHIM = readFileSync(new URL('../public/claude-shim.js', import.meta.url), 'utf8');
const GAME = readFileSync(new URL('../src/game/Component.js', import.meta.url), 'utf8');

function method(name) {
  const start = GAME.search(new RegExp('\\n  (async )?' + name + '\\('));
  if (start < 0) throw new Error('method not found: ' + name);
  const end = GAME.indexOf('\n  }\n', start);
  const body = GAME.slice(start + 1, end + 4);
  // one-line methods end on their own line
  const nl = GAME.indexOf('\n', start + 1);
  return GAME.slice(start + 1, nl).trimEnd().endsWith('}') ? GAME.slice(start + 1, nl) : body;
}

export function fakeStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k),
    key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; },
  };
}

export function browser(origin, { speed = 20, fetchImpl = fetch } = {}) {
  const doc = new EventTarget(); doc.visibilityState = 'visible';
  const ctx = {
    location: { origin, protocol: 'http:', host: new URL(origin).host, href: origin + '/' },
    document: doc, fetch: fetchImpl, WebSocket, console, Promise, JSON, Math, Date, Object, Array, Error, TextEncoder, Uint8Array,
    // unref: a fake browser's reconnect/ping timers must not keep the test process alive
    setTimeout: (f, ms, ...a) => setTimeout(f, (ms || 0) / speed, ...a).unref(), clearTimeout,
    setInterval: (f, ms, ...a) => setInterval(f, Math.max(1, (ms || 0) / speed), ...a).unref(), clearInterval,
    crypto: globalThis.crypto, localStorage: fakeStorage(),
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(SHIM, ctx);
  return ctx;
}

// the game's own account code, running in a fake browser
export function gameAccounts(win) {
  const names = ['cloudDb', 'cloudPath', 'cloudGet', 'cloudPut', 'accKeys', 'loadAccounts', 'saveAccounts', 'saveAccount', 'hashPw', 'doAuth'];
  const obj = vm.runInContext('({\n' + names.map(method).join(',\n') + '\n})', win);
  Object.assign(obj, {
    state: { authMode: '' }, msgs: [],
    ensureAudio() {}, sfx() {}, useData() {},
    setState(s) { Object.assign(this.state, s); if (s.authMsg) this.msgs.push(s.authMsg); },
  });
  return obj;
}

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export async function until(fn, ms = 3000) {
  const t = Date.now();
  while (Date.now() - t < ms) { if (await fn()) return true; await wait(10); }
  throw new Error('timed out waiting');
}
