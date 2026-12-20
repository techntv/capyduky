// Node-side half of the template oracle, shared by test/codemod.test.js, test/oracle.test.js and tests-e2e/oracle.spec.js:
// stub/serialize React trees with the same rules as capture.js renderTree, load codemod output, build sc-if variants.
// (jsdom-based helpers are in xdc-jsdom.js: Playwright's loader cannot load jsdom.)
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export const PROPS = { sound: true, lives: 3, eventPreview: 'auto' }; // data-props defaults of the page

// snapshot → values: {__fn: path} becomes a function tagged with its path (capture.js renderTree's stub)
export function stub(v) {
  if (!v || typeof v !== 'object') return v;
  if (v.__fn !== undefined) { const f = function () {}; f.__stub = v.__fn; return f; }
  if (Array.isArray(v)) return v.map(stub);
  const o = {};
  for (const k of Object.keys(v)) o[k] = stub(v[k]);
  return o;
}

// React nodes → plain JSON tree (capture.js renderTree rules; data-dc-tpl is dropped on both sides)
const isEl = (v) => v && typeof v === 'object' && v.$$typeof;
// elements added after the port (x-dc's template never had them): left out so the rest still has to match
const ADDED = /\bhome-music\b/;
export function toTree(n) {
  if (n == null || typeof n === 'boolean') return null;
  if (typeof n !== 'object') return String(n);
  if (Array.isArray(n)) return n.map(toTree).filter((x) => x !== null);
  if (!isEl(n)) return { __obj: Object.keys(n).join(',') };
  if (ADDED.test(n.props?.className || '')) return null;
  const props = {};
  let children = [];
  for (const [k, v] of Object.entries(n.props || {})) {
    if (k === 'data-dc-tpl') continue;
    if (k === 'children') children = toTree(Array.isArray(v) ? v : [v]);
    else if (typeof v === 'function') props[k] = v.__stub ? '@' + v.__stub : '@fn';
    else if (v && typeof v === 'object' && !isEl(v)) props[k] = JSON.parse(JSON.stringify(v));
    else props[k] = v;
  }
  const type = typeof n.type === 'string' ? n.type : n.type === Symbol.for('react.fragment') ? '#fragment' : (n.type && (n.type.displayName || n.type.name)) || '?';
  return { type, key: n.key, props, children };
}
export const sha1 = (s) => createHash('sha1').update(s).digest('hex');

// codemod output (JSX source) → its render function, without writing a file
export async function loadRender(code) {
  const { transformWithOxc } = await import('vite');
  const React = require('react');
  const js = (await transformWithOxc(code, 'view.jsx', { jsx: { runtime: 'classic' } })).code
    .replace(/^import .* from "react";$/m, '').replace(/^export function render/m, 'function render');
  return new Function('React', 'Fragment', 'isValidElement', js + '\nreturn render;')(React, React.Fragment, React.isValidElement);
}

// one variant of a JSON snapshot, or null when the op changes nothing. Self-contained: the Playwright spec
// also runs its source inside the page.
export function applyOp(snap, op) {
  const out = JSON.parse(JSON.stringify(snap));
  const keys = op.path.split('.');
  let cur = out;
  for (const k of keys.slice(0, -1)) {
    if (cur[k] === undefined || cur[k] === null) cur[k] = {};
    if (typeof cur[k] !== 'object') return null;
    cur = cur[k];
  }
  const last = keys[keys.length - 1], before = cur[last];
  if (op.flip) cur[last] = !before;
  else if (before === op.value) return null;
  else cur[last] = op.value;
  return out;
}

