// Browser-side helpers for the template oracle (installed with page.addInitScript, test-only; the page is untouched).
// - captures the live game instance by wrapping the x-dc Logic class's renderVals
// - snapshot(): { ...props, ...renderVals() } as JSON, every function replaced by a tagged stub {__fn: "<key path>"}
// - renderTree(vals): x-dc's compiled template (registry entry tpl) applied to a snapshot, as a plain JSON tree
//   (same rules as tree.js toTree; data-dc-tpl dropped)
export const ORACLE_INIT = () => {
  const iv = setInterval(() => {
    const r = window.__dcRegistry; const e = r && (typeof r.get === 'function' ? r.get('Root') : r.Root);
    if (!e || !e.Logic || e.Logic.prototype.__oracle) return;
    clearInterval(iv);
    const orig = e.Logic.prototype.renderVals;
    e.Logic.prototype.__oracle = true;
    e.Logic.prototype.renderVals = function () { window.__capyLogic = this; return orig.call(this); };
  }, 1);
  const isEl = (v) => v && typeof v === 'object' && v.$$typeof;
  window.__oracle = {
    snapshot() {
      const seen = new WeakSet();
      const walk = (v, path) => {
        if (typeof v === 'function') return { __fn: path };
        if (!v || typeof v !== 'object') return v;
        if (v instanceof Node) return { __node: v.nodeName };
        if (seen.has(v)) return { __cycle: path };
        seen.add(v);
        if (Array.isArray(v)) return v.map((x, i) => walk(x, path + '[' + i + ']'));
        const o = {}; for (const k of Object.keys(v)) o[k] = walk(v[k], path ? path + '.' + k : k); return o;
      };
      const l = window.__capyLogic; // the host renders tpl({ ...props, ...renderVals() }); logic.props is that props object
      return walk({ ...(l.props || {}), ...(l.renderVals() || {}) }, '');
    },
    renderTree(snap) {
      const stub = (v) => {
        if (!v || typeof v !== 'object') return v;
        if (v.__fn !== undefined) { const f = function () {}; f.__stub = v.__fn; return f; }
        if (Array.isArray(v)) return v.map(stub);
        const o = {}; for (const k of Object.keys(v)) o[k] = stub(v[k]); return o;
      };
      const r = window.__dcRegistry; const e = typeof r.get === 'function' ? r.get('Root') : r.Root;
      const tree = (n) => {
        if (n == null || typeof n === 'boolean') return null;
        if (typeof n !== 'object') return String(n);
        if (Array.isArray(n)) return n.map(tree).filter((x) => x !== null);
        if (!isEl(n)) return { __obj: Object.keys(n).join(',') };
        const props = {}; let children = [];
        for (const [k, v] of Object.entries(n.props || {})) {
          if (k === 'data-dc-tpl') continue;
          if (k === 'children') children = tree(Array.isArray(v) ? v : [v]);
          else if (typeof v === 'function') props[k] = v.__stub ? '@' + v.__stub : '@fn';
          else if (v && typeof v === 'object' && !isEl(v)) props[k] = JSON.parse(JSON.stringify(v));
          else props[k] = v;
        }
        const type = typeof n.type === 'string' ? n.type : n.type === Symbol.for('react.fragment') ? '#fragment' : (n.type && (n.type.displayName || n.type.name)) || '?';
        return { type, key: n.key, props, children };
      };
      return tree(e.tpl(stub(snap), window.__capyLogic));
    },
  };
};
