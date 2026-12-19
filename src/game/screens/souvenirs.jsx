import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function Souvenirs(v, host) {
  return v.souvOpen ? (
    <Fragment key="11">
      {"\n          "}
      <div key="1" role="dialog" aria-modal="true" aria-label={v.souvTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
        {"\n            "}
        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "620px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "10px" }}>
          {"\n              "}
          <div key="1" style={{ position: "sticky", top: "-18px", zIndex: "2", margin: "-18px -22px 0", padding: "14px 16px 8px 22px", background: "#fff8ec", display: "flex", alignItems: "center", gap: "10px" }}>
            <svg key="0" width="30" height="28" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M3 0h4v1h-4zM2 1h1v2h-1zM7 1h1v2h-1zM0 3h10v6h-10z" fill="#3b2a52" />
              <path key="1" d="M1 4h8v4h-8z" fill="#ffd36e" />
              <path key="2" d="M1 4h8v1h-8z" fill="#ff7aa2" />
              <path key="3" d="M4 5h2v2h-2z" fill="#e8475a" />
            </svg>
            <h2 key="1|15.1x93d50" style={{ margin: "0", minWidth: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.souvTitle, 1)}{""}</Fragment>
            </h2>
            {"\n                "}
            <span key="3" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "2px 10px", background: "#ffc4dd", border: "3px solid #3b2a52", fontSize: "22px", whiteSpace: "nowrap" }}>
              {v.hasSpr ? (
                <Fragment key="0">
                  <img key="0" src={v.candleIcon} alt="" style={{ height: "22px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 22px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                </Fragment>
              ) : null}
              <span key="1|18.5jok33">
                <Fragment key="0">{""}{$text(v.candlesLabel, 1)}{""}</Fragment>
              </span>
            </span>
            <button key="4" className="capy-btn" type="button" aria-label={v.codeClose} title={v.codeClose} onClick={v.closeSouv} style={{ marginLeft: "auto", width: "46px", height: "46px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#ff5c6c", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52" }}>
              <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M0 0h2v1h-2zM5 0h2v1h-2zM1 1h2v1h-2zM4 1h2v1h-2zM2 2h3v1h-3zM3 3h1v1h-1zM2 4h3v1h-3zM1 5h2v1h-2zM4 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2z" fill="#ffffff" />
              </svg>
            </button>
          </div>
          {"\n              "}
          <p key="3|14.1368tam" style={{ margin: "0", fontSize: "20px", lineHeight: "1.15", color: "#6b4f8a" }}>
            <Fragment key="0">{""}{$text(v.souvInfo, 1)}{""}</Fragment>
          </p>
          {"\n              "}
          <Fragment key="5">
            {$list(v.souvList).map((it, $index) => (
              <Fragment key={$index}>
                {"\n                "}
                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "4px 6px 4px 10px", background: "#fff0f6", border: "3px solid #3b2a52" }}>
                  {"\n                  "}
                  <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: "0", flex: "1 1 auto" }}>
                    {"\n                    "}
                    <span key="1" style={{ width: "44px", display: "flex", justifyContent: "center", flex: "none" }}>
                      {v.hasSpr ? (
                        <Fragment key="0">
                          <img key="0" src={it?.icon} alt="" style={{ height: "30px", width: "auto", maxWidth: "44px", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; max-width: 44px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                        </Fragment>
                      ) : null}
                    </span>
                    {"\n                    "}
                    <span key="3|52.y4qdft" style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                      <span key="0|13.192frxd" style={{ fontSize: "23px", lineHeight: "1.05" }}>
                        <Fragment key="0">{""}{$text(it?.name, 1)}{""}</Fragment>
                      </span>
                      <span key="1|13.1ba3qe7" style={{ fontSize: "19px", lineHeight: "1.05", color: "#6b4f8a" }}>
                        <Fragment key="0">{""}{$text(it?.desc, 1)}{""}</Fragment>
                      </span>
                    </span>
                    {"\n                  "}
                  </div>
                  {"\n                  "}
                  <div key="3" style={{ position: "relative", display: "flex", marginLeft: "auto" }}>
                    {"\n                    "}
                    {it?.canBuy ? (
                      <Fragment key="1">
                        <button key="0|14.1yhvt4w" className="capy-btn" type="button" aria-label={it?.aria} onClick={it?.buy} style={{ background: "#a6e8b0", minWidth: "150px", minHeight: "44px", padding: "2px 12px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                          <Fragment key="0">{""}{$text(it?.label, 1)}{""}</Fragment>
                        </button>
                      </Fragment>
                    ) : null}
                    {"\n                    "}
                    {it?.short ? (
                      <Fragment key="3">
                        <button key="0|14.1yhvt4w" className="capy-btn" type="button" aria-label={it?.aria} onClick={it?.buy} style={{ background: "#ece6f5", minWidth: "150px", minHeight: "44px", padding: "2px 12px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                          <Fragment key="0">{""}{$text(it?.label, 1)}{""}</Fragment>
                        </button>
                      </Fragment>
                    ) : null}
                    {"\n                    "}
                    {it?.owned ? (
                      <Fragment key="5">
                        <span key="0|19.pmkcal" style={{ minWidth: "150px", boxSizing: "border-box", padding: "8px 12px", textAlign: "center", background: "#ffe27a", border: "3px solid #3b2a52", fontSize: "23px" }}>
                          <Fragment key="0">{""}{$text(it?.ownedLabel, 1)}{""}</Fragment>
                        </span>
                      </Fragment>
                    ) : null}
                    {"\n                    "}
                    {it?.showMsg ? (
                      <Fragment key="7">
                        <span key="0|12.9ocssn" className="capy-pop" role="status" style={{ position: "absolute", right: "0", bottom: "calc(100% + 4px)", whiteSpace: "nowrap", padding: "2px 12px", background: "#ff7aa2", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontSize: "22px", lineHeight: "1.1", pointerEvents: "none", zIndex: "3" }}>
                          <Fragment key="0">{""}{$text(it?.msg, 1)}{""}</Fragment>
                        </span>
                      </Fragment>
                    ) : null}
                    {"\n                  "}
                  </div>
                  {"\n                "}
                </div>
                {"\n              "}
              </Fragment>
            ))}
          </Fragment>
          {"\n            "}
        </div>
        {"\n          "}
      </div>
      {"\n        "}
    </Fragment>
  ) : null;
}
