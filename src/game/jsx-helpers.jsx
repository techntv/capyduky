// Helpers for the JSX generated from the x-dc template (scripts/xdc-to-jsx.mjs): they reproduce x-dc's rendering rules.
import React, { Fragment, isValidElement } from 'react';

export const $list = (x) => (Array.isArray(x) ? x : []); // sc-for: anything but an array renders nothing
// {{ }} in text: undefined/null/booleans render nothing, elements and arrays pass through, the rest is a span
export const $text = (x, k) =>
  x === undefined || x === null || typeof x === 'boolean' ? null
    : isValidElement(x) || Array.isArray(x) ? <Fragment key={k}>{x}</Fragment>
    : <span key={k} className="sc-interp">{String(x)}</span>;
export const $or = (x, d) => (x === undefined ? d : x); // value/checked: undefined becomes "" / false
// x-dc sets static styles as cssText too, once per element; only styles that repeat a property (CSS fallbacks) need it here
const $cssRefs = new Map();
export const $css = (s) => {
  let f = $cssRefs.get(s);
  if (!f) $cssRefs.set(s, (f = (el) => { if (el && el.__dcCss !== s) { el.__dcCss = s; el.style.cssText = s; } }));
  return f;
};
