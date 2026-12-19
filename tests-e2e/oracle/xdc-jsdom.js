// x-dc's own compiler run in jsdom, and the sc-if variant ops of a template (Vitest side; the Playwright spec
// runs ifOps in a child process because its module loader cannot load jsdom).
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import { preprocess, extractTemplate } from '../../scripts/xdc-to-jsx.mjs';

const ROOT = new URL('../../', import.meta.url);

// x-dc's compiled template for a template source, from public/support.js booted in jsdom. fetch(location)
// returns the page so the runtime recompiles from the raw source, as it does in the browser after boot.
export async function bootXdc(template) {
  const page = `<!doctype html><html><head></head><body><x-dc>${template}</x-dc>` +
    '<script type="text/x-dc" data-dc-script>class Component extends DCLogic { renderVals() { return {}; } }</script></body></html>';
  const dom = new JSDOM(page, { runScripts: 'outside-only', url: 'http://localhost/' });
  const w = dom.window;
  w.fetch = () => Promise.resolve({ ok: true, text: () => Promise.resolve(page) });
  w.console.warn = () => {}; // "{{ x }} never resolved" warnings
  w.eval(readFileSync(new URL('public/support.js', ROOT), 'utf8'));
  for (let i = 0; i < 200; i++) {
    const r = w.__dcRegistry, e = r && (typeof r.get === 'function' ? r.get('Root') : r.Root);
    if (e && e.tpl && e.html === template && !e.tplStale) return { tpl: (vals) => e.tpl(vals, {}), window: w };
    await new Promise((res) => setTimeout(res, 10));
  }
  throw new Error('x-dc did not compile the template in jsdom');
}

// sc-if conditions → variant ops over root paths: {path, flip: true} or {path, value} for `path === literal`
export function ifOps(template) {
  const { document } = new JSDOM('').window;
  const tpl = document.createElement('template');
  tpl.innerHTML = preprocess(template);
  const ops = new Map();
  const walk = (node, locals) => {
    for (const el of node.children) {
      const tag = el.localName;
      if (tag === 'sc-if') {
        const m = (el.getAttribute('value') || '').match(/^\s*\{\{([\s\S]+?)\}\}\s*$/);
        if (m) {
          const src = m[1].replace(/'[^']*'|"[^"]*"/g, (q) => q.replace(/[.\w$]/g, ' '));
          for (const t of src.matchAll(/[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\.\d+)*/g)) {
            const p = t[0];
            if (locals.has(p.split('.')[0]) || /^(true|false|null|undefined)$/.test(p) || /^\d/.test(p)) continue;
            ops.set(p + '!', { path: p, flip: true });
          }
          for (const c of m[1].matchAll(/([A-Za-z_$][\w$.]*)\s*[!=]==?\s*('([^']*)'|"([^"]*)"|(-?\d+(?:\.\d+)?))/g)) {
            if (locals.has(c[1].split('.')[0])) continue;
            const value = c[5] !== undefined ? Number(c[5]) : c[3] ?? c[4];
            ops.set(c[1] + '=' + JSON.stringify(value), { path: c[1], value });
          }
        }
      }
      walk(el, tag === 'sc-for' ? new Set([...locals, el.getAttribute('as') || 'item', '$index']) : locals);
    }
  };
  walk(tpl.content, new Set());
  return [...ops.values()];
}

export const legacyTemplate = () => extractTemplate(readFileSync(new URL('legacy/index.html', ROOT), 'utf8'));
