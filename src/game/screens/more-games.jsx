import React, { Fragment } from 'react';
import { $text } from '../jsx-helpers.jsx';

export function MoreGames(v, host) {
  return v.isGames ? (
    <Fragment key="7">
      {"\n        "}
      <h1 key="1|11.1ntpnou" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "40px", lineHeight: "1", textAlign: "center" }}>
        <Fragment key="0">{""}{$text(v.T?.k57, 1)}{""}</Fragment>
      </h1>
      {"\n        "}
      <div key="3" style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%", maxWidth: "560px" }}>
        {"\n          "}
        <button key="1" className="capy-btn" type="button" onClick={v.openMerge} style={{ display: "flex", alignItems: "center", gap: "16px", width: "100%", minHeight: "84px", boxSizing: "border-box", padding: "12px 18px", border: "4px solid #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "left", background: "#fff8ec", color: "#3b2a52", boxShadow: "6px 6px 0 #a6e8b0" }}>
          {"\n            "}
          <span key="1" style={{ display: "flex", alignItems: "flex-end", gap: "4px", flex: "none" }}>
            <svg key="0" width="36" height="30" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M3 1h6v1h-6zM2 2h8v1h-8zM1 3h10v6h-10zM2 9h8v1h-8z" fill="#3b2a52" />
              <path key="1" d="M3 2h6v1h-6zM2 3h8v5h-8zM3 8h6v1h-6z" fill="#8fe39a" />
              <path key="2" d="M4 4h1v2h-1zM7 4h1v2h-1z" fill="#3b2a52" />
              <path key="3" d="M3 3h1v1h-1z" fill="#ffffff" />
            </svg>
            <svg key="1" width="46" height="38" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M3 1h6v1h-6zM2 2h8v1h-8zM1 3h10v6h-10zM2 9h8v1h-8z" fill="#3b2a52" />
              <path key="1" d="M3 2h6v1h-6zM2 3h8v5h-8zM3 8h6v1h-6z" fill="#ff9bb8" />
              <path key="2" d="M4 4h1v2h-1zM7 4h1v2h-1z" fill="#3b2a52" />
              <path key="3" d="M3 3h1v1h-1z" fill="#ffffff" />
            </svg>
          </span>
          {"\n            "}
          <span key="3|48.eceo1" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span key="0|11.1ntr75c" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.T?.k59, 1)}{""}</Fragment>
            </span>
            <span key="1|11.1nu9onc" style={{ fontSize: "21px", color: "#6b4f8a" }}>
              <Fragment key="0">{""}{$text(v.T?.k60, 1)}{""}</Fragment>
            </span>
          </span>
          {"\n          "}
        </button>
        {"\n          "}
        <button key="3" className="capy-btn" type="button" onClick={v.openMukbang} style={{ display: "flex", alignItems: "center", gap: "16px", width: "100%", minHeight: "84px", boxSizing: "border-box", padding: "12px 18px", border: "4px solid #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "left", background: "#fff8ec", color: "#3b2a52", boxShadow: "6px 6px 0 #ff9bb8" }}>
          {"\n            "}
          <span key="1" style={{ width: "82px", display: "flex", justifyContent: "center", flex: "none" }}>
            <svg key="0" width="40" height="36" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M1 3h8v1h-8zM0 4h10v1h-10zM1 5h8v2h-8zM2 7h6v1h-6z" fill="#3b2a52" />
              <path key="1" d="M1 4h8v1h-8zM2 5h6v1h-6z" fill="#ffffff" />
              <path key="2" d="M3 2h1v2h-1zM5 1h1v3h-1zM7 2h1v2h-1z" fill="#e8475a" />
              <path key="3" d="M3 4h4v1h-4z" fill="#ffd36e" />
              <path key="4" d="M8 0h1v4h-1zM9 0h1v4h-1z" fill="#9a6440" />
            </svg>
          </span>
          {"\n            "}
          <span key="3|59.dg8eu0" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span key="0|17.1bjjcx5" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.mkGameTitle, 1)}{""}</Fragment>
            </span>
            <span key="1|16.vm6886" style={{ fontSize: "21px", color: "#6b4f8a" }}>
              <Fragment key="0">{""}{$text(v.mkGameDesc, 1)}{""}</Fragment>
            </span>
          </span>
          {"\n          "}
        </button>
        {"\n          "}
        <button key="5" className="capy-btn" type="button" onClick={v.openTycoon} style={{ display: "flex", alignItems: "center", gap: "16px", width: "100%", minHeight: "84px", boxSizing: "border-box", padding: "12px 18px", border: "4px solid #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "left", background: "#fff8ec", color: "#3b2a52", boxShadow: "6px 6px 0 #8fd0ff" }}>
          {"\n            "}
          <span key="1" style={{ width: "82px", display: "flex", justifyContent: "center", flex: "none" }}>
            <svg key="0" width="34" height="44" viewBox="0 0 8 11" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M5 0h1v3h-1z" fill="#e8475a" />
              <path key="1" d="M0 3h8v1h-8zM1 4h6v6h-6zM2 10h4v1h-4z" fill="#3b2a52" />
              <path key="2" d="M1 4h6v1h-6z" fill="#ffffff" />
              <path key="3" d="M2 5h4v4h-4z" fill="#e8c8a8" />
              <path key="4" d="M2 8h1v1h-1zM4 8h1v1h-1zM3 7h1v1h-1zM5 7h1v1h-1z" fill="#3b2a52" />
            </svg>
          </span>
          {"\n            "}
          <span key="3|48.17bqa3i" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span key="0|11.1nubzu3" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.T?.k63, 1)}{""}</Fragment>
            </span>
            <span key="1|11.1nub83u" style={{ fontSize: "21px", color: "#6b4f8a" }}>
              <Fragment key="0">{""}{$text(v.T?.k62, 1)}{""}</Fragment>
            </span>
          </span>
          {"\n          "}
        </button>
        {"\n          "}
        <button key="7" className="capy-btn" type="button" onClick={v.openStudio} style={{ display: "flex", alignItems: "center", gap: "16px", width: "100%", minHeight: "84px", boxSizing: "border-box", padding: "12px 18px", border: "4px solid #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "left", background: "#fff8ec", color: "#3b2a52", boxShadow: "6px 6px 0 #c9a2ff" }}>
          {"\n            "}
          <span key="1" style={{ width: "82px", display: "flex", justifyContent: "center", flex: "none" }}>
            <svg key="0" width="40" height="36" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M0 2h10v7h-10z" fill="#3b2a52" />
              <path key="1" d="M1 3h8v5h-8z" fill="#c9a2ff" />
              <path key="2" d="M0 0h2v2h-2zM4 0h2v2h-2zM8 0h2v2h-2z" fill="#3b2a52" />
              <path key="3" d="M2 0h2v2h-2zM6 0h2v2h-2z" fill="#ffd36e" />
              <path key="4" d="M4 4h1v3h-1zM5 5h1v1h-1z" fill="#ffffff" />
            </svg>
          </span>
          {"\n            "}
          <span key="3|57.1e4hy4h" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span key="0|15.6tqgvu" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.T?.kStudio, 1)}{""}</Fragment>
            </span>
            <span key="1|16.c6mvge" style={{ fontSize: "21px", color: "#6b4f8a" }}>
              <Fragment key="0">{""}{$text(v.T?.kStudioD, 1)}{""}</Fragment>
            </span>
          </span>
          {"\n          "}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <button key="5|11.1nucrkc" className="capy-btn" type="button" onClick={v.backHome} style={{ minHeight: "44px", padding: "2px 20px", background: "#e8deff", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px" }}>
        <Fragment key="0">{""}{$text(v.T?.k64, 1)}{""}</Fragment>
      </button>
      {"\n      "}
    </Fragment>
  ) : null;
}
