// Codemod: the frozen page's x-dc template (legacy/index.html <x-dc>…</x-dc>) → src/game/view.jsx + public/game.css.
// It ports the template compiler in source/support.js (Yt/Xt preprocessing, _e/j/be/ye/we/ve/Oe/H, O getters,
// P expressions, st style strings, xe keys) so that render(v, host) returns the same React elements as x-dc's
// tpl(v, host). Usage: node scripts/xdc-to-jsx.mjs
import { JSDOM } from 'jsdom';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// ---- preprocessing (support.js Yt/Xt), regexes copied verbatim
const W = 'sc-camel-';
const INLINE = new Set('a abbr b bdi bdo br cite code del dfn em i ins kbd mark q s samp small span strike strong sub sup u var wbr'.split(' '));
const RAW = { select: 'sc-raw-select', table: 'sc-raw-table', tbody: 'sc-raw-tbody', thead: 'sc-raw-thead', tfoot: 'sc-raw-tfoot', tr: 'sc-raw-tr', td: 'sc-raw-td', th: 'sc-raw-th', caption: 'sc-raw-caption' };
const UNRAW = Object.fromEntries(Object.entries(RAW).map(([t, n]) => [n, t]));
const BOOL = new Set('allowFullScreen async autoFocus autoPlay checked controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden itemScope loop multiple muted noModule noValidate open playsInline readOnly required reversed scoped seamless selected'.split(' '));
const EVENTS = { onclick: 'onClick', onchange: 'onChange', oninput: 'onInput', onsubmit: 'onSubmit', onkeydown: 'onKeyDown', onkeyup: 'onKeyUp', onkeypress: 'onKeyPress', onmousedown: 'onMouseDown', onmouseup: 'onMouseUp', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave', onfocus: 'onFocus', onblur: 'onBlur', ondoubleclick: 'onDoubleClick', oncontextmenu: 'onContextMenu', onmousemove: 'onMouseMove', onmouseover: 'onMouseOver', onmouseout: 'onMouseOut', onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp', onpointermove: 'onPointerMove', onpointerenter: 'onPointerEnter', onpointerleave: 'onPointerLeave', onpointercancel: 'onPointerCancel', onpointerover: 'onPointerOver', onpointerout: 'onPointerOut', ongotpointercapture: 'onGotPointerCapture', onlostpointercapture: 'onLostPointerCapture', ontouchstart: 'onTouchStart', ontouchend: 'onTouchEnd', ontouchmove: 'onTouchMove', ontouchcancel: 'onTouchCancel', ondragstart: 'onDragStart', ondragend: 'onDragEnd', ondragenter: 'onDragEnter', ondragleave: 'onDragLeave', ondragover: 'onDragOver', onanimationstart: 'onAnimationStart', onanimationend: 'onAnimationEnd', onanimationiteration: 'onAnimationIteration', ontransitionend: 'onTransitionEnd' };
const Vt = `(?:[^>"']|"[^"]*"|'[^']*')*`;
const Kt = new RegExp('<(x-import|dc-import)(' + Vt + ')/>', 'gi');
const rt = `(?:=\\s*"[^"]*"|=\\s*'[^']*'|=(?!\\s*["'])|[^>=])*`;
const Zt = new RegExp('(<!---?>|<!--[\\s\\S]*?--!?>)|(<(script|style|textarea|title)(?=[\\s/>])' + rt + '>)([\\s\\S]*?<\\/\\3(?=[\\s/>])[^>]*>)|<[a-zA-Z][^\\s/>]*(?=[\\s/>])' + rt + '>', 'gi');
const Jt = /=\s*"[^"]*"|=\s*'[^']*'|(\s)([a-z]+[A-Z][A-Za-z0-9]*)(?=\s*=)/g;
function Xt(t) {
  const n = (e) => e.replace(Jt, (o, r, s) => (s === undefined ? o : r + W + s.replace(/[A-Z]/g, (i) => '-' + i.toLowerCase())));
  return t.replace(Zt, (e, o, r, s, i) => (o !== undefined ? e : r ? n(r) + i : n(e)));
}
export function preprocess(t) {
  t = t.replace(Kt, (n, e, o) => '<' + e + o + '></' + e + '>');
  t = t.replace(/<helmet(\s|>)/gi, '<sc-helmet$1').replace(/<\/helmet\s*>/gi, '</sc-helmet>');
  t = Xt(t);
  for (const [n, e] of Object.entries(RAW)) t = t.replace(new RegExp('(</?)' + n + '(?=[\\s>])', 'gi'), '$1' + e);
  return t;
}
const U = (t) => t.replace(/-([a-z])/g, (n, e) => e.toUpperCase());
export function st(t) { // style string → React style object (support.js st)
  const n = {};
  for (const e of t.split(';')) {
    const o = e.indexOf(':');
    if (o < 0) continue;
    const r = e.slice(0, o).trim();
    n[r.startsWith('--') ? r : U(r)] = e.slice(o + 1).trim();
  }
  return n;
}
// the raw page source between <x-dc …> and the last </x-dc> (support.js tt: what the runtime compiles after boot)
export function extractTemplate(html) {
  const m = /<x-dc(?:\s[^>]*)?>/.exec(html), e = html.lastIndexOf('</x-dc>');
  if (!m || e < m.index) throw new Error('no <x-dc> block');
  return html.slice(m.index + m[0].length, e);
}

// ---- expressions (support.js P/Ft/Bt/Wt): parsed here, emitted as JS over `v` and loop locals
const ID = /^[A-Za-z_$][A-Za-z0-9_$]*/, NUM = /^-?\d+(\.\d+)?$/;
function Ft(t) { let n = 0; for (let e = 0; e < t.length - 1; e++) if (t[e] === '(') n++; else if (t[e] === ')' && (n--, n === 0)) return false; return true; }
function Bt(t) {
  let n = 0;
  for (let e = 0; e < t.length; e++) {
    const o = t[e];
    if (o === '[' || o === '(') n++;
    else if (o === ']' || o === ')') n--;
    else if (n === 0 && (o === '=' || o === '!') && t[e + 1] === '=') {
      if ((e > 0 && (t[e - 1] === '=' || t[e - 1] === '!')) || !t.slice(0, e).trim()) continue;
      return { index: e, op: t[e + 2] === '=' ? o + '==' : o + '=' };
    }
  }
  return null;
}
export function expr(src, scope = new Set()) {
  const e = String(src).trim();
  if (!e) return 'undefined';
  if (e[0] === '(' && e[e.length - 1] === ')' && Ft(e)) return expr(e.slice(1, -1), scope);
  const o = Bt(e);
  if (o) return `(${expr(e.slice(0, o.index), scope)} ${o.op} ${expr(e.slice(o.index + o.op.length), scope)})`;
  if (e[0] === '!') return '!' + expr(e.slice(1), scope);
  if (e === 'true' || e === 'false' || e === 'null' || e === 'undefined') return e;
  if (NUM.test(e)) { const n = Number(e); return Object.is(n, -0) ? '-0' : String(n); }
  if (e.length >= 2 && (e[0] === '"' || e[0] === "'") && e[e.length - 1] === e[0]) return JSON.stringify(e.slice(1, -1));
  return path(e, scope);
}
function path(n, scope) { // a?.b?.[c]; any trailing junk makes the whole lookup undefined, as in Wt
  const m = n.match(ID);
  if (!m) return 'undefined';
  let code = scope.has(m[0]) ? m[0] : 'v.' + m[0], r = m[0].length;
  while (r < n.length) {
    if (n[r] === '.') {
      const s = n.slice(r + 1).match(ID) || n.slice(r + 1).match(/^\d+/);
      if (!s) return 'undefined';
      code += !/^\d/.test(s[0]) ? '?.' + s[0] : String(Number(s[0])) === s[0] ? `?.[${s[0]}]` : `?.[${JSON.stringify(s[0])}]`;
      r += 1 + s[0].length;
    } else if (n[r] === '[') {
      let s = 1, i = r + 1;
      for (; i < n.length && s > 0;) { if (n[i] === '[') s++; else if (n[i] === ']' && (s--, s === 0)) break; i++; }
      if (s !== 0) return 'undefined';
      code += `?.[${expr(n.slice(r + 1, i), scope)}]`;
      r = i + 1;
    } else return 'undefined';
  }
  return code;
}
const tplEsc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/\r/g, '\\r');
// attribute getter (support.js O): whole "{{ e }}" → value; mixed text → string with "" for nullish; else literal
function getter(l, scope) {
  const m = l.match(/^\s*\{\{([\s\S]+?)\}\}\s*$/);
  if (m) return { kind: 'expr', code: expr(m[1], scope) };
  if (l.includes('{{')) return { kind: 'interp', code: '`' + l.split(/\{\{([\s\S]+?)\}\}/g).map((p, i) => (i & 1 ? '${' + expr(p, scope) + ' ?? ""}' : tplEsc(p))).join('') + '`' };
  return { kind: 'static', code: JSON.stringify(l) };
}

// ---- nodes (support.js j/be/ye/we/ve/Oe/H)
const NO_HASH = new Set('script style textarea option title select canvas iframe video audio'.split(' '));
const RESERVED = new Set(['v', 'host', 'React', 'Fragment', 'isValidElement', '$list', '$text', '$or', '$st', '$style', '$index', 'undefined', 'null', 'true', 'false']);
const JS_WORDS = new Set('break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof new null return super switch this throw true try typeof var void while with yield let static implements interface package private protected public await arguments eval'.split(' '));
function xe(t) { // inline-only elements get a content hash in their key
  const n = t.cloneNode(true);
  for (const r of n.querySelectorAll('*')) while (r.attributes.length) r.removeAttribute(r.attributes[0].name);
  const e = n.innerHTML;
  let o = 5381;
  for (let r = 0; r < e.length; r++) o = ((o << 5) + o + e.charCodeAt(r)) | 0;
  return e.length + '.' + (o >>> 0).toString(36);
}
const objKey = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
const styleObj = (o) => '{ ' + Object.entries(o).map(([k, x]) => objKey(k) + ': ' + JSON.stringify(x)).join(', ') + ' }';
const safeText = (s) => !/[{}<>&]/.test(s) && /^\S(?:[ \S]*\S)?$/.test(s);
const safeAttr = (s) => !/["&\n\r\t]/.test(s);

class Compiler {
  constructor() { this.used = new Set(); this.css = []; this.headTags = []; this.notes = []; this.cssRefs = 0; }
  helper(name) { this.used.add(name); return name; }
  kept(parent) { // compiled children: comments and whitespace-only text without a plain space are dropped (j/ye)
    return [...parent.childNodes].filter((n) => (n.nodeType === 3 ? n.nodeValue.includes('{{') || n.nodeValue.trim() || n.nodeValue.includes(' ') : n.nodeType === 1));
  }
  children(parent, scope, ind) { return this.kept(parent).map((n, k) => this.node(n, k, scope, ind)); }
  // a node as { jsx } (usable as JSX child and as expression) or { expr } (JS expression)
  node(n, k, scope, ind) {
    if (n.nodeType === 3) return this.text(n.nodeValue, k, scope, ind);
    const tag = n.tagName.toLowerCase();
    if (tag === 'sc-for') return this.forNode(n, k, scope, ind);
    if (tag === 'sc-if') return this.ifNode(n, k, scope, ind);
    if (tag === 'sc-helmet') return this.helmet(n);
    if (tag === 'x-import' || tag === 'dc-import') throw new Error(`unsupported x-dc feature: <${tag}>`);
    return this.element(n, k, scope, ind);
  }
  text(s, k, scope, ind) {
    if (!s.includes('{{')) return safeText(s) ? { jsx: s, text: true } : { expr: JSON.stringify(s) };
    const parts = s.split(/\{\{([\s\S]+?)\}\}/g).map((p, i) => '{' + (i & 1 ? `${this.helper('$text')}(${expr(p, scope)}, ${i})` : JSON.stringify(p)) + '}');
    return { jsx: `<Fragment key="${k}">${parts.join('')}</Fragment>` };
  }
  ifNode(n, k, scope, ind) {
    const kids = this.children(n, scope, ind + '    ');
    return { expr: `${getter(n.getAttribute('value') || '', scope).code} ? (\n${ind}  ${this.wrap(`<Fragment key="${k}">`, kids, '</Fragment>', ind + '  ')}\n${ind}) : null` };
  }
  forNode(n, k, scope, ind) {
    const as = n.getAttribute('as') || 'item';
    if (!ID.test(as) || ID.exec(as)[0] !== as || RESERVED.has(as) || JS_WORDS.has(as)) throw new Error(`unsupported sc-for as="${as}"`);
    const inner = new Set([...scope, as, '$index']);
    const list = getter(n.getAttribute('list') || '', scope).code;
    const kids = this.children(n, inner, ind + '      ');
    const item = this.wrap('<Fragment key={$index}>', kids, '</Fragment>', ind + '    ');
    return { jsx: `<Fragment key="${k}">\n${ind}  {${this.helper('$list')}(${list}).map((${as}, $index) => (\n${ind}    ${item}\n${ind}  ))}\n${ind}</Fragment>` };
  }
  helmet(n) { // runs in <head>, renders null but keeps its child index
    for (const c of n.children) {
      if (c.localName === 'style') this.css.push(c.textContent);
      else this.headTags.push(c.outerHTML);
    }
    return { expr: 'null' };
  }
  element(t, g, scope, ind) {
    const tag = UNRAW[t.localName] || t.localName;
    const hash = t.childNodes.length > 0 && !NO_HASH.has(tag) && [...t.querySelectorAll('*')].every((d) => INLINE.has(d.localName));
    const props = [];
    let checked = false;
    for (const { name: f, value: l } of [...t.attributes]) {
      if (f === 'sc-name' || f === 'data-dc-tpl') continue;
      if (/^data-keyframes-(css|attr)-/.test(f)) throw new Error('unsupported x-dc feature: ' + f);
      let c = f;
      if (c.startsWith(W)) c = U(c.slice(W.length));
      if (c === 'hint-size') continue;
      if (c.startsWith('style-')) throw new Error('unsupported x-dc feature: ' + c);
      if (c === 'class') c = 'className';
      else if (c === 'for') c = 'htmlFor';
      else if (c.startsWith('on')) c = EVENTS[c] || 'on' + c[2].toUpperCase() + c.slice(3);
      else if (c === 'checked' && t.localName === 'input' && !l.includes('{{')) { props.push(['defaultChecked', true]); checked = true; continue; }
      else if (l === '' && BOOL.has(c)) { props.push([c, true]); continue; }
      if (c === 'key' || c === 'children') throw new Error(`unsupported attribute ${c} on <${tag}>`);
      const gt = getter(l, scope);
      if (c === 'ref') { if (gt.kind === 'expr') props.push([c, gt.code]); continue; } // x-dc drops string refs
      if (c === 'style') props.push([c, gt.kind === 'static' ? styleObj(st(l)) : gt.kind === 'interp' ? `${this.helper('$st')}(${gt.code})` : `${this.helper('$style')}(${gt.code})`]);
      else if ((c === 'value' || c === 'checked') && gt.kind === 'expr') props.push([c, `${this.helper('$or')}(${gt.code}, ${c === 'checked' ? 'false' : '""'})`]);
      else props.push([c, gt.kind === 'static' && safeAttr(l) ? { str: l } : gt.code]);
    }
    const css = this.cssFallbacks(t);
    if (css) {
      if (props.some(([c]) => c === 'ref')) throw new Error(`<${tag}>: ref plus a style that repeats a property`);
      props.push(['ref', `${this.helper('$css')}(${JSON.stringify(css)})`]);
    }
    const key = `key="${g}${hash ? '|' + xe(t) : ''}${checked ? '|checked' : ''}"`;
    const attrs = [key, ...props.map(([c, x]) => {
      const val = x === true ? '' : typeof x === 'object' ? `="${x.str}"` : `={${x}}`;
      return /^[A-Za-z_$][\w$-]*$/.test(c) ? c + val : `{...{ ${JSON.stringify(c)}: ${x === true ? 'true' : typeof x === 'object' ? JSON.stringify(x.str) : x} }}`;
    })].join(' ');
    const kids = this.children(t, scope, ind + '  ');
    return { jsx: kids.length ? this.wrap(`<${tag} ${attrs}>`, kids, `</${tag}>`, ind) : `<${tag} ${attrs} />` };
  }
  // x-dc also applies a static style string as cssText (its ref), which keeps CSS fallbacks such as
  // "image-rendering: pixelated; image-rendering: crisp-edges"; the st() object keeps only the last one
  cssFallbacks(t) {
    const s = t.getAttribute('style');
    if (s == null || s.includes('{{')) return null;
    if (/!\s*important/i.test(s)) throw new Error('unsupported: !important in an inline style');
    const names = s.split(';').filter((d) => d.includes(':')).map((d) => d.slice(0, d.indexOf(':')).trim());
    if (names.every((d, i) => names.indexOf(d) === i)) return null;
    this.cssRefs++;
    return s;
  }
  wrap(open, kids, close, ind) {
    if (!kids.length) return open.replace(/>$/, ' />');
    return open + kids.map((c) => `\n${ind}  ` + (c.jsx ?? `{${c.expr}}`)).join('') + `\n${ind}${close}`;
  }
}

const HELPERS = {
  $list: 'const $list = (x) => (Array.isArray(x) ? x : []); // sc-for: anything but an array renders nothing',
  $text: `// {{ }} in text: undefined/null/booleans render nothing, elements and arrays pass through, the rest is a span
const $text = (x, k) =>
  x === undefined || x === null || typeof x === 'boolean' ? null
    : isValidElement(x) || Array.isArray(x) ? <Fragment key={k}>{x}</Fragment>
    : <span key={k} className="sc-interp">{String(x)}</span>;`,
  $or: 'const $or = (x, d) => (x === undefined ? d : x); // value/checked: undefined becomes "" / false',
  $st: `const $st = (s) => { // style string → object, as x-dc does
  const o = {};
  for (const d of s.split(';')) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const k = d.slice(0, i).trim();
    o[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = d.slice(i + 1).trim();
  }
  return o;
};`,
  $css: `// x-dc sets static styles as cssText too, once per element; only styles that repeat a property (CSS fallbacks) need it here
const $cssRefs = new Map();
const $css = (s) => {
  let f = $cssRefs.get(s);
  if (!f) $cssRefs.set(s, (f = (el) => { if (el && el.__dcCss !== s) { el.__dcCss = s; el.style.cssText = s; } }));
  return f;
};`,
  $style: 'const $style = (w) => (typeof w === \'string\' ? $st(w) : w);',
};

// template source → { code, css, headTags, notes }
export function compileTemplate(src) {
  const { document } = new JSDOM('').window;
  const tpl = document.createElement('template');
  tpl.innerHTML = preprocess(src);
  const c = new Compiler();
  const top = c.children(tpl.content, new Set(), '    ');
  if (c.used.has('$style')) c.used.add('$st');
  const imports = ['Fragment', ...(c.used.has('$text') ? ['isValidElement'] : [])];
  const code = [
    '// GENERATED by scripts/xdc-to-jsx.mjs from the <x-dc> template in legacy/index.html. Do not edit by hand:',
    '// change the template or the codemod, then run `node scripts/xdc-to-jsx.mjs`.',
    ...(c.headTags.length ? ['// <helmet> tags not rendered here (load them from index.html):', ...c.headTags.map((h) => '//   ' + h)] : []),
    '// The <helmet> CSS is in public/game.css.',
    `import React, { ${imports.join(', ')} } from 'react';`,
    '',
    ...Object.keys(HELPERS).filter((h) => c.used.has(h)).map((h) => HELPERS[h]),
    '',
    '// same elements and keys as x-dc\'s compiled template: tpl(v, host)',
    'export function render(v, host) {',
    '  v = v || {};',
    '  return [',
    ...top.map((n) => '    ' + (n.jsx !== undefined && !n.text ? n.jsx : n.expr ?? JSON.stringify(n.jsx)) + ','),
    '  ];',
    '}',
    '',
  ].join('\n');
  if (c.cssRefs) c.notes.push(`${c.cssRefs} elements keep a CSS fallback through $css`);
  return { code, css: c.css.join('\n'), headTags: c.headTags, notes: c.notes };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = new URL('..', import.meta.url);
  const out = compileTemplate(extractTemplate(readFileSync(new URL('legacy/index.html', root), 'utf8')));
  const view = new URL('src/game/view.jsx', root);
  // view.jsx was split into src/game/screens/ by hand; regenerating would undo that
  if (!readFileSync(view, 'utf8').startsWith('// GENERATED')) throw new Error('src/game/view.jsx is maintained by hand now; not overwriting it');
  writeFileSync(view, out.code);
  writeFileSync(new URL('public/game.css', root), out.css);
  console.log(`view.jsx ${out.code.length} chars, game.css ${out.css.length} chars`);
  for (const h of out.headTags) console.log('helmet tag (not rendered):', h);
  for (const n of out.notes) console.log('note:', n);
}
