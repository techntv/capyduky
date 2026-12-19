// The game's state model, ported from the x-dc runtime (source/support.js) it used to run on:
// - DCLogic: the base class the game extends. setState merges into this.state IMMEDIATELY (the game reads its
//   state right after writing it, and its Phaser loop reads it every frame), then asks the host to re-render.
// - Host: the React component that owns one logic instance, renders the template with
//   { ...props, ...logic.renderVals() }, and wraps every lifecycle call in try/catch like x-dc did.
// Kept deliberately close to the original; see test/dc.test.js for the behaviour checks against it.
import React from 'react';

const h = React.createElement;
const msg = (e) => (e instanceof Error && e.message ? e.message : String(e));

export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    this.__host = undefined;
  }
  setState(patch, cb) { if (this.__host) this.__host.__setLogicState(patch, cb); }
  forceUpdate() { if (this.__host) this.__host.forceUpdate(); }
  componentDidMount() {}
  componentDidUpdate() {}
  componentWillUnmount() {}
  renderVals() { return {}; }
}
export const StreamableLogic = DCLogic;

// props: { Logic, render(vals, host), name, ...userProps }
export class Host extends React.Component {
  static getDerivedStateFromError(e) { return { __err: msg(e) }; }

  constructor(props) {
    super(props);
    this.state = { __v: 0, __err: null };
    this.__ctorError = null;
    try { this.logic = new props.Logic(this.__userProps()); } catch (e) {
      console.error(e);
      this.__ctorError = props.name + ': ' + msg(e);
      this.logic = new DCLogic(this.__userProps());
    }
    this.logic.__host = this;
  }

  __userProps() { const { Logic, render, name, ...user } = this.props; return user; } // eslint-disable-line no-unused-vars

  __setLogicState(patch, cb) {
    const prev = this.logic.state, next = typeof patch === 'function' ? patch(prev) : patch;
    this.logic.state = { ...prev, ...next };
    this.setState((s) => ({ __v: s.__v + 1 }), cb); // cb runs after the commit, as in React
  }

  componentDidCatch(e, info) { console.error('[dc-runtime] render error in <' + this.props.name + '>:', e, info?.componentStack || ''); }
  componentDidMount() { try { this.logic.componentDidMount(); } catch (e) { console.error(e); } }
  componentDidUpdate(prevProps) {
    this.logic.props = this.__userProps();
    try { this.logic.componentDidUpdate(prevProps); } catch (e) { console.error(e); }
  }
  componentWillUnmount() { try { this.logic.componentWillUnmount(); } catch (e) { console.error(e); } }

  render() {
    const base = { className: 'sc-host', 'data-sc-name': this.props.name };
    if (this.state.__err) { // x-dc shows the chrome error plus its placeholder box
      return h('div', { ...base, className: 'sc-host sc-has-error' },
        h('div', { className: 'sc-logic-error', 'data-omelette-chrome': '' }, this.props.name + ': ' + this.state.__err),
        h('div', { className: 'sc-placeholder', style: { width: '100%', height: '60px' }, title: this.props.name },
          h('div', { className: 'sc-placeholder-error' }, this.props.name + ': ' + this.state.__err)));
    }
    const user = this.__userProps();
    this.logic.props = user;
    let vals = user, error = this.__ctorError;
    try { vals = { ...user, ...(this.logic.renderVals() || {}) }; } catch (e) {
      console.error(e);
      error = this.props.name + '.renderVals(): ' + msg(e);
    }
    return h('div', { ...base, className: 'sc-host' + (error ? ' sc-has-error' : '') },
      error && h('div', { className: 'sc-logic-error', 'data-omelette-chrome': '' }, error),
      this.props.render(vals, this));
  }
}
