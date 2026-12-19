import React, { Fragment } from 'react';
import { $list, $text } from '../jsx-helpers.jsx';

export function MenuSettings(v, host) {
  return v.homeSetOpen ? (
    <Fragment key="19">
      {"\n          "}
      <div key="1" role="dialog" aria-modal="true" aria-label={v.T?.k18} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
        {"\n            "}
        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "520px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "12px" }}>
          {"\n              "}
          <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg key="0" width="26" height="26" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M3 0h2v1h-2zM0 3h1v2h-1zM7 3h1v2h-1zM3 7h2v1h-2zM1 1h1v1h-1zM6 1h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM2 1h4v1h-4zM1 2h6v4h-6zM2 6h4v1h-4z" fill="#3b2a52" />
              <path key="1" d="M3 3h2v2h-2z" fill="#fff8ec" />
            </svg>
            <h2 key="1|11.1nqwr63" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.T?.k18, 1)}{""}</Fragment>
            </h2>
            <button key="2" className="capy-btn" type="button" aria-label={v.codeClose} title={v.codeClose} onClick={v.closeHomeSet} style={{ marginLeft: "auto", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#ff5c6c", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52" }}>
              <svg key="0" width="20" height="20" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M0 0h2v1h-2zM5 0h2v1h-2zM1 1h2v1h-2zM4 1h2v1h-2zM2 2h3v1h-3zM3 3h1v1h-1zM2 4h3v1h-3zM1 5h2v1h-2zM4 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2z" fill="#ffffff" />
              </svg>
            </button>
          </div>
          {"\n              "}
          <div key="3" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
            <span key="0|11.1nrlei3" style={{ fontSize: "24px" }}>
              <Fragment key="0">{""}{$text(v.T?.k27, 1)}{""}</Fragment>
            </span>
            <div key="1" role="group" style={{ display: "flex", gap: "8px" }}>
              {v.musicOn ? (
                <Fragment key="0">
                  <button key="0|16.1j4g2iz" className="capy-btn" type="button" aria-pressed="true" onClick={v.musicOnFn} style={{ background: "#a6e8b0", boxShadow: "0 4px 0 #3b2a52", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{"✓ "}{$text(v.setLblOn, 1)}{""}</Fragment>
                  </button>
                  <button key="1|15.8osiza" className="capy-btn" type="button" aria-pressed="false" onClick={v.musicOffFn} style={{ background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{""}{$text(v.setLblOff, 1)}{""}</Fragment>
                  </button>
                </Fragment>
              ) : null}
              {v.musicOnNot ? (
                <Fragment key="1">
                  <button key="0|14.1bmciwo" className="capy-btn" type="button" aria-pressed="false" onClick={v.musicOnFn} style={{ background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{""}{$text(v.setLblOn, 1)}{""}</Fragment>
                  </button>
                  <button key="1|17.176pci1" className="capy-btn" type="button" aria-pressed="true" onClick={v.musicOffFn} style={{ background: "#a6e8b0", boxShadow: "0 4px 0 #3b2a52", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{"✓ "}{$text(v.setLblOff, 1)}{""}</Fragment>
                  </button>
                </Fragment>
              ) : null}
            </div>
          </div>
          {"\n              "}
          <p key="5|15.12sv6un" role="status" style={{ margin: "0", fontSize: "21px", color: "#6b4f8a" }}>
            <Fragment key="0">{""}{$text(v.trackText, 1)}{""}</Fragment>
          </p>
          {"\n              "}
          <div key="7" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {"\n                "}
            <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
              <span key="0|17.12agswv" style={{ fontSize: "22px" }}>
                <Fragment key="0">{""}{$text(v.setPickSong, 1)}{""}</Fragment>
              </span>
              <button key="1|11.1ns5fgl" className="capy-btn" type="button" onClick={v.randomTrack} style={{ background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                <Fragment key="0">{""}{$text(v.T?.k30, 1)}{""}</Fragment>
              </button>
            </div>
            {"\n                "}
            <Fragment key="3">
              {$list(v.trackList).map((tk, $index) => (
                <Fragment key={$index}>
                  <div key="0" className="set-tk">
                    {"\n                  "}
                    {tk?.current ? (
                      <Fragment key="1">
                        <button key="0|50.14omxv4" className="capy-btn" type="button" aria-pressed="true" onClick={tk?.pick} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", textAlign: "left", background: "#ff9bb8", boxShadow: "0 4px 0 #3b2a52", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                          <span key="0|13.1en048z">
                            <Fragment key="0">{""}{$text(tk?.name, 1)}{""}</Fragment>
                          </span>
                          <span key="1|11.1nrg0ec" className="tk-mood">
                            <Fragment key="0">{""}{$text(v.T?.k20, 1)}{""}</Fragment>
                          </span>
                        </button>
                      </Fragment>
                    ) : null}
                    {"\n                  "}
                    {tk?.other ? (
                      <Fragment key="3">
                        <button key="0|52.oe7wzh" className="capy-btn" type="button" aria-pressed="false" onClick={tk?.pick} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", textAlign: "left", background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                          <span key="0|13.1en048z">
                            <Fragment key="0">{""}{$text(tk?.name, 1)}{""}</Fragment>
                          </span>
                          <span key="1|13.12dough" className="tk-mood" style={{ color: "#6b4f8a", fontWeight: "400" }}>
                            <Fragment key="0">{""}{$text(tk?.mood, 1)}{""}</Fragment>
                          </span>
                        </button>
                      </Fragment>
                    ) : null}
                    {"\n                "}
                  </div>
                </Fragment>
              ))}
            </Fragment>
            {"\n              "}
          </div>
          {"\n              "}
          {v.hasAccount ? (
            <Fragment key="9">
              <div key="0" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
                <span key="0|14.9zp4ik" style={{ fontSize: "22px" }}>
                  <Fragment key="0">{""}{$text(v.accLabel, 1)}{""}</Fragment>
                </span>
                <button key="1|17.678gen" className="capy-btn" type="button" onClick={v.logout} style={{ minHeight: "44px", padding: "2px 16px", background: "#ffd6e2", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                  <Fragment key="0">{""}{$text(v.logoutLabel, 1)}{""}</Fragment>
                </button>
              </div>
            </Fragment>
          ) : null}
          {"\n              "}
          <div key="11" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
            <span key="0|11.1ns6yx3" style={{ fontSize: "24px" }}>
              <Fragment key="0">{""}{$text(v.T?.k32, 1)}{""}</Fragment>
            </span>
            <div key="1" role="group" style={{ display: "flex", gap: "8px" }}>
              {v.sfxOn ? (
                <Fragment key="0">
                  <button key="0|16.1j4g2iz" className="capy-btn" type="button" aria-pressed="true" onClick={v.sfxOnFn} style={{ background: "#a6e8b0", boxShadow: "0 4px 0 #3b2a52", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{"✓ "}{$text(v.setLblOn, 1)}{""}</Fragment>
                  </button>
                  <button key="1|15.8osiza" className="capy-btn" type="button" aria-pressed="false" onClick={v.sfxOffFn} style={{ background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{""}{$text(v.setLblOff, 1)}{""}</Fragment>
                  </button>
                </Fragment>
              ) : null}
              {v.sfxOnNot ? (
                <Fragment key="1">
                  <button key="0|14.1bmciwo" className="capy-btn" type="button" aria-pressed="false" onClick={v.sfxOnFn} style={{ background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{""}{$text(v.setLblOn, 1)}{""}</Fragment>
                  </button>
                  <button key="1|17.176pci1" className="capy-btn" type="button" aria-pressed="true" onClick={v.sfxOffFn} style={{ background: "#a6e8b0", boxShadow: "0 4px 0 #3b2a52", minHeight: "44px", padding: "2px 16px", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{"✓ "}{$text(v.setLblOff, 1)}{""}</Fragment>
                  </button>
                </Fragment>
              ) : null}
            </div>
          </div>
          {"\n            "}
        </div>
        {"\n          "}
      </div>
      {"\n        "}
    </Fragment>
  ) : null;
}
