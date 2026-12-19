import React, { Fragment } from 'react';
import { $text } from '../jsx-helpers.jsx';

export function Language(v, host) {
  return v.isLang ? (
    <Fragment key="3">
      {"\n        "}
      {v.hasWelcome ? (
        <Fragment key="1">
          <p key="0|13.4vf36p" className="welcome-msg" role="status" style={{ margin: "0", padding: "6px 16px", background: "#a6e8b0", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontSize: "22px", textAlign: "center" }}>
            <Fragment key="0">{""}{$text(v.welcome, 1)}{""}</Fragment>
          </p>
        </Fragment>
      ) : null}
      {"\n        "}
      <h1 key="3|50.430ngv" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "40px", lineHeight: "1.1", textAlign: "center" }}>
        Chọn ngôn ngữ
        <br key="1" />
        <span key="2|20.4d36pl" style={{ fontSize: "30px", color: "#6b4f8a" }}>
          Choose your language
        </span>
      </h1>
      {"\n        "}
      <div key="5" style={{ display: "flex", flexDirection: "column", gap: "22px", width: "100%", maxWidth: "420px" }}>
        {"\n          "}
        <button key="1|75.1y1nwmz" className="capy-btn bb-btn" type="button" lang="vi" onClick={v.pickVi} style={{ width: "100%", minHeight: "96px", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", padding: "12px 22px", boxSizing: "border-box", background: "#ff9bb8", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "20px", boxShadow: "inset 0 -9px 0 #e0668e, inset 0 5px 0 rgba(255, 255, 255, 0.55), 0 8px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "32px" }}>
          {"\n            "}
          <span key="1|2.3hns4" aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "56px", height: "40px", background: "#fff8ec", border: "3px solid #3b2a52", borderRadius: "8px", fontSize: "22px" }}>
            VI
          </span>
          {"\n            "}
          <span key="3|10.mw4i34">
            Tiếng Việt
          </span>
          {"\n          "}
        </button>
        {"\n          "}
        <button key="3|72.1sq89e6" className="capy-btn bb-btn" type="button" lang="en" onClick={v.pickEn} style={{ width: "100%", minHeight: "96px", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", padding: "12px 22px", boxSizing: "border-box", background: "#8fd0ff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "20px", boxShadow: "inset 0 -9px 0 #4a98d6, inset 0 5px 0 rgba(255, 255, 255, 0.55), 0 8px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "32px" }}>
          {"\n            "}
          <span key="1|2.3hnco" aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "56px", height: "40px", background: "#fff8ec", border: "3px solid #3b2a52", borderRadius: "8px", fontSize: "22px" }}>
            EN
          </span>
          {"\n            "}
          <span key="3|7.1kerlu7">
            English
          </span>
          {"\n          "}
        </button>
        {"\n        "}
      </div>
      {"\n      "}
    </Fragment>
  ) : null;
}
