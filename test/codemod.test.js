// The x-dc → JSX codemod (scripts/xdc-to-jsx.mjs) against x-dc's own compiler (public/support.js in jsdom):
// each fixture template must give the same React tree (type, key, props, children) for the same values.
import { describe, it, expect } from 'vitest';
import { compileTemplate } from '../scripts/xdc-to-jsx.mjs';
import { loadRender, toTree, stub } from '../tests-e2e/oracle/tree.js';
import { bootXdc } from '../tests-e2e/oracle/xdc-jsdom.js';

const fn = (p) => ({ __fn: p });
async function same(template, ...valueSets) {
  const out = compileTemplate(template);
  const [x, render] = await Promise.all([bootXdc(template), loadRender(out.code)]);
  for (const vals of valueSets) {
    const want = toTree(x.tpl(stub(vals))), got = toTree(render(stub(vals)));
    expect(got).toEqual(want);
    expect(JSON.stringify(got)).toBe(JSON.stringify(want)); // prop order too
  }
  return { out, x, render };
}

describe('codemod matches x-dc', () => {
  it('expressions', () => same(
    `<p>{{ a }}|{{ a.b.c }}|{{ a[k] }}|{{ a['b'] }}|{{ list.0 }}|{{ list[i].n }}|{{ missing.deep.path }}</p>
<div>{{ n === 3 }} {{ s !== 'x' }} {{ n == "3" }} {{ n != 3 }} {{ a == b == c }} {{ !flag }} {{ !!flag }} {{ (n) }} {{ ((n === 3)) }}</div>
<div>{{ n > 3 }} {{ a.b() }} {{ "lit" }} {{ 'q' }} {{ -1.5 }} {{ 007 }} {{ null }} {{ true }} {{ undefined }} {{ el }} {{ arr }} {{ obj }} {{ zero }} {{ empty }}</div>
<span title="{{ n === 3 }}" data-x="{{ !flag }}"></span>`,
    { a: { b: { c: 'C' }, k: 'K' }, k: 'k', list: [{ n: 1 }, { n: 2 }], i: 1, n: 3, s: 'y', flag: false, b: 1, c: true, el: { $$typeof: Symbol.for('react.element') }, arr: ['x', 'y'], obj: { z: 1 }, zero: 0, empty: '' },
    { a: null, n: '3', s: 'x', flag: 1, list: 'no' },
    {},
  ).then(() => {}));

  it('attributes: static, whole-expression, interpolated, class/for, missing values', () => same(
    `<div class="a {{ x }} {{ missing }}" id="i1" title="{{a}}{{b}}" aria-pressed="{{ flag }}" data-n="{{ n }}" lang="vi">
  <label for="f">L</label><img src="{{ src }}" alt="">
  <a href="x?a=1&amp;b=&quot;2&quot;" data-q='he said "hi"'>link</a>
</div>`,
    { x: 'X', a: 1, b: 2, flag: true, n: 0, src: 's.png' },
    {},
  ));

  it('sc-if: truthiness, nesting, empty bodies, static values', () => same(
    `<sc-if value="{{ on }}"><b>on</b> text {{ n }}</sc-if>
<sc-if value="{{ !on }}"><i>off</i></sc-if>
<sc-if value="{{ mode === 'a' }}"><sc-if value="{{ inner }}"><u>both</u></sc-if><s>a</s></sc-if>
<sc-if value="{{ on }}"></sc-if><sc-if value="yes"><em>static</em></sc-if><sc-if value=""><em>never</em></sc-if>
<sc-if value="{{ zero }}" hint-placeholder-val="{{ true }}"><em>zero</em></sc-if>`,
    { on: true, n: 2, mode: 'a', inner: 1, zero: 0 },
    { on: 0, mode: 'b' },
    { on: '', mode: 'a', inner: null },
  ));

  it('sc-for: $index, keys, nesting, shadowing, default name, non-arrays', () => same(
    `<ul><sc-for list="{{ rows }}" as="row" hint-placeholder-count="3"><li class="r{{ $index }}" onClick="{{ row.pick }}">{{ row.name }} #{{ $index }}
  <sc-for list="{{ row.cells }}" as="c"><span>{{ c }}/{{ $index }}/{{ row.name }}</span></sc-for>
  <sc-for list="{{ row.cells }}" as="row"><b>{{ row }}</b></sc-for>
</li></sc-for></ul>
<sc-for list="{{ items }}"><i>{{ item }}</i></sc-for><sc-for list="{{ nope }}" as="z"><i>{{ z }}</i></sc-for><sc-for list="{{ text }}" as="z"><i>{{ z }}</i></sc-for>
<p>{{ $index }}</p>`,
    { rows: [{ name: 'A', cells: [1, 2], pick: fn('rows[0].pick') }, { name: 'B', cells: [], pick: fn('rows[1].pick') }], items: ['x', 'y'], text: 'abc' },
    { rows: [], items: null },
  ));

  it('events, refs and camelCase attributes', async () => {
    const vals = { tap: fn('tap'), down: fn('down'), key: fn('key'), setBox: fn('setBox'), setNone: undefined };
    const { x, render } = await same(
      `<div onClick="{{ tap }}" onPointerDown="{{ down }}" onkeydown="{{ key }}" onpointerup="{{ tap }}" onDoubleClick="{{ tap }}" ref="{{ setBox }}" tabIndex="0">
  <svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill-opacity="0.5"><path d="M0 0h8" strokeWidth="2"></path><clipPath id="c"></clipPath></svg>
  <span ref="literal" maxlength="3" spellcheck="false">r</span>
</div>`, vals);
    const s = stub(vals), mine = render(s).find((e) => e && e.type === 'div'), theirs = x.tpl(s).find((e) => e && e.type === 'div');
    expect(mine.ref).toBe(s.setBox); // x-dc wraps the ref with its style callback; both end up calling setBox
    expect(typeof theirs.ref).toBe('function');
  });

  it('boolean attributes and value/checked defaults', () => same(
    `<button disabled>d</button><input readOnly hidden><input type="checkbox" checked><input type="checkbox" checked="{{ c }}">
<input value="{{ v }}"><input value="{{ nul }}"><progress value="{{ p }}" max="10"></progress><input value="static" placeholder="">`,
    { c: true, v: 'x', nul: null, p: 3 },
    {},
  ));

  it('style strings', async () => {
    const { out } = await same(
      `<div style="width: 10px; --gap: 4px; -webkit-text-stroke: 1px red; background-image: url(a.png); margin:0 auto;">a</div>
<img src="a.png" style="image-rendering: pixelated; image-rendering: crisp-edges"><div style="">e</div><div style="color: {{ c }}">i</div><div style="{{ s }}">w</div>`,
      { c: 'red', s: 'top: 1px; z-index: 2' },
      { s: { top: '2px' } },
      {},
    );
    expect(out.code).toContain('$css("image-rendering: pixelated; image-rendering: crisp-edges")');
  });

  it('raw table and select tags, inline-content key hashes, whitespace text', () => same(
    `<table><tbody><tr><td>{{ a }}</td><th>h</th></tr></tbody></table><select><option value="1">one</option></select>
<p>Hello <b>world</b> &amp; <i class="x">{{ a }}</i></p><p>Hello <b>world</b> &amp; <i class="y">{{ a }}</i></p><div><span>{{ a }}</span><div></div></div>
<h1>Tiếng Việt · <small>nbsp&nbsp;here</small></h1>
<div>
  <span>a</span>  <span>b</span>
	<span>c</span>
</div>`,
    { a: 'A' },
  ));

  it('helmet: CSS goes to game.css, the slot stays', async () => {
    const tpl = `<helmet>\n<link href="https://x.test/f.css" rel="stylesheet">\n<style>\n.a{color:red}\n</style>\n</helmet>\n<div class="a">x</div>`;
    const { out } = await same(tpl, {});
    expect(out.css).toBe('\n.a{color:red}\n');
    expect(out.headTags).toEqual(['<link href="https://x.test/f.css" rel="stylesheet">']);
    expect(out.code).toMatch(/return \[\n {4}null,\n {4}<div key="1\|/);
  });
});
