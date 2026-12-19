// @vitest-environment jsdom
// src/dc.js vs the x-dc runtime it replaces: DCLogic is compared with the original class pulled out of
// public/support.js; the Host is checked against the behaviour of the original host (same file).
import { test, vi } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { DCLogic, Host } from '../src/dc.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const h = React.createElement;

const SUPPORT = readFileSync(import.meta.dirname + '/../public/support.js', 'utf8') // jsdom swaps URL, so no file: URL here;
const src = SUPPORT.slice(SUPPORT.indexOf('var I=class{') + 4, SUPPORT.indexOf('};function Ue(') + 1);
const OriginalDCLogic = new Function('T', 'return ' + src.slice(2))((o, k, v) => { o[k] = v; });

test('DCLogic matches the original x-dc class', () => {
  for (const C of [OriginalDCLogic, DCLogic]) {
    const calls = [], l = new C({ a: 1 });
    assert.deepEqual([l.props, l.state, l.__host], [{ a: 1 }, {}, undefined]);
    assert.deepEqual(new C().props, {});
    assert.deepEqual(l.renderVals(), {});
    l.setState({ x: 1 }); l.forceUpdate(); // no host yet: no-ops
    l.__host = { __setLogicState: (p, cb) => calls.push(['set', p, cb]), forceUpdate: () => calls.push(['force']) };
    const cb = () => {};
    l.setState({ x: 1 }, cb); l.forceUpdate();
    assert.deepEqual(calls, [['set', { x: 1 }, cb], ['force']]);
  }
});

function mount(Logic, props = {}, render = (v) => h('p', null, JSON.stringify(v))) {
  const el = document.createElement('div');
  const root = createRoot(el);
  let host;
  const draw = (p) => act(() => root.render(h(Host, { Logic, name: 'Root', render: (v, hst) => { host = hst; return render(v); }, ...p })));
  draw(props);
  return { el, root, draw, get host() { return host; } };
}

test('setState is synchronous, re-renders, and runs its callback after the commit', () => {
  class L extends DCLogic { renderVals() { return { n: this.state.n ?? 0 }; } }
  const m = mount(L, { lives: 3 });
  assert.equal(m.el.innerHTML, '<div class="sc-host" data-sc-name="Root"><p>{"lives":3,"n":0}</p></div>');
  let seenInCb;
  act(() => {
    m.host.logic.setState({ n: 1 }, () => { seenInCb = m.el.textContent; });
    assert.equal(m.host.logic.state.n, 1); // readable at once, before React renders
    m.host.logic.setState((s) => ({ n: s.n + 1 }));
    assert.equal(m.host.logic.state.n, 2);
  });
  assert.equal(seenInCb, '{"lives":3,"n":2}');
  assert.equal(m.el.textContent, '{"lives":3,"n":2}');
});

test('forceUpdate re-renders; new props reach logic.props and componentDidUpdate', () => {
  let ext = 'a';
  const seen = [];
  class L extends DCLogic {
    renderVals() { return { ext }; }
    componentDidUpdate(prev) { seen.push([prev.lives, this.props.lives]); }
  }
  const m = mount(L, { lives: 3 });
  ext = 'b'; act(() => m.host.logic.forceUpdate());
  assert.equal(m.el.textContent, '{"lives":3,"ext":"b"}');
  m.draw({ lives: 2 });
  assert.equal(m.host.logic.props.lives, 2);
  assert.deepEqual(seen.at(-1), [3, 2]);
  assert.equal('Logic' in m.host.logic.props || 'render' in m.host.logic.props || 'name' in m.host.logic.props, false);
});

test('lifecycle errors are logged, not thrown', () => {
  const err = vi.spyOn(console, 'error').mockImplementation(() => {});
  const order = [];
  class L extends DCLogic {
    componentDidMount() { order.push('mount'); throw new Error('m'); }
    componentDidUpdate() { order.push('update'); throw new Error('u'); }
    componentWillUnmount() { order.push('unmount'); throw new Error('w'); }
  }
  const m = mount(L);
  act(() => m.host.logic.setState({ a: 1 }));
  act(() => m.root.unmount());
  assert.deepEqual(order, ['mount', 'update', 'unmount']);
  assert.equal(err.mock.calls.length, 3);
  err.mockRestore();
});

test('constructor, renderVals and template errors render the x-dc error chrome', () => {
  const err = vi.spyOn(console, 'error').mockImplementation(() => {});
  class Ctor extends DCLogic { constructor(p) { super(p); throw new Error('boom'); } }
  let m = mount(Ctor);
  assert.equal(m.host.logic.constructor, DCLogic);
  assert.match(m.el.innerHTML, /^<div class="sc-host sc-has-error" data-sc-name="Root"><div class="sc-logic-error" data-omelette-chrome="">Root: boom<\/div><p>/);

  class Vals extends DCLogic { renderVals() { throw new Error('bad'); } }
  m = mount(Vals, { lives: 1 });
  assert.match(m.el.innerHTML, /sc-has-error.*Root\.renderVals\(\): bad<\/div><p>\{"lives":1\}<\/p>/);

  const Bad = () => { throw new Error('tpl'); }; // the boundary catches what the template's children throw
  m = mount(DCLogic, {}, () => h(Bad));
  assert.equal(m.el.innerHTML, '<div class="sc-host sc-has-error" data-sc-name="Root"><div class="sc-logic-error" data-omelette-chrome="">Root: tpl</div>'
    + '<div class="sc-placeholder" style="width: 100%; height: 60px;" title="Root"><div class="sc-placeholder-error">Root: tpl</div></div></div>');
  err.mockRestore();
});
