import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function EventInfo(v, host) {
  return v.evInfoOpen ? (
    <Fragment key="21">
      {"\n          "}
      <div key="1" role="dialog" aria-modal="true" aria-label={v.evInfoTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
        {"\n            "}
        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "560px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 20px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "10px" }}>
          {"\n              "}
          <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg key="0" width="30" height="30" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M2 0h1v2h-1zM6 0h1v2h-1zM0 1h9v8h-9z" fill="#3b2a52" />
              <path key="1" d="M1 3h7v5h-7z" fill="#fff8ec" />
              <path key="2" d="M1 2h7v1h-7z" fill="#e8475a" />
              <path key="3" d="M2 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1z" fill="#8fd0ff" />
              <path key="4" d="M6 6h1v1h-1z" fill="#ff9bb8" />
            </svg>
            <h2 key="1|17.1mfo7oe" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.evInfoTitle, 1)}{""}</Fragment>
            </h2>
            <button key="2" className="capy-btn" type="button" aria-label={v.codeClose} title={v.codeClose} onClick={v.closeEvInfo} style={{ marginLeft: "auto", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#ff5c6c", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52" }}>
              <svg key="0" width="20" height="20" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M0 0h2v1h-2zM5 0h2v1h-2zM1 1h2v1h-2zM4 1h2v1h-2zM2 2h3v1h-3zM3 3h1v1h-1zM2 4h3v1h-3zM1 5h2v1h-2zM4 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2z" fill="#ffffff" />
              </svg>
            </button>
          </div>
          {"\n              "}
          {v.evInfoList ? (
            <Fragment key="3">
              {"\n                "}
              <p key="1|16.wh2jwy" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a" }}>
                <Fragment key="0">{""}{$text(v.evInfoNote, 1)}{""}</Fragment>
              </p>
              {"\n                "}
              <Fragment key="3">
                {$list(v.evInfoRows).map((er, $index) => (
                  <Fragment key={$index}>
                    {"\n                  "}
                    <button key="1" className={`capy-btn ${er?.cls ?? ""}`} type="button" onClick={er?.pick} style={{ fontFamily: "inherit", width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "8px 12px", boxSizing: "border-box", textAlign: "left", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52" }}>
                      {"\n                    "}
                      <span key="1" style={{ flex: "none", width: "40px", display: "flex", justifyContent: "center" }}>
                        <img key="0" src={er?.icon} alt="" style={{ height: "30px", width: "auto", maxWidth: "40px", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; max-width: 40px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      </span>
                      {"\n                    "}
                      <span key="3" style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span key="0|13.1ayzk4b" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", lineHeight: "1.1" }}>
                          <Fragment key="0">{""}{$text(er?.name, 1)}{""}</Fragment>
                        </span>
                        <span key="1|13.uhge98" style={{ fontSize: "18px", lineHeight: "1.15" }}>
                          <Fragment key="0">{""}{$text(er?.when, 1)}{""}</Fragment>
                        </span>
                        {"\n                      "}
                        {er?.live ? (
                          <Fragment key="3">
                            <span key="0|13.1ds9xzt" style={{ alignSelf: "flex-start", padding: "0 8px", background: "#4fae66", color: "#ffffff", borderRadius: "8px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "17px" }}>
                              <Fragment key="0">{""}{$text(er?.next, 1)}{""}</Fragment>
                            </span>
                          </Fragment>
                        ) : null}
                        {"\n                      "}
                        {er?.soon ? (
                          <Fragment key="5">
                            <span key="0|13.1ds9xzt" style={{ fontSize: "17px", color: "#6b4f8a" }}>
                              <Fragment key="0">{""}{$text(er?.next, 1)}{""}</Fragment>
                            </span>
                          </Fragment>
                        ) : null}
                        {"\n                    "}
                      </span>
                      {"\n                    "}
                      <span key="5|1.3zdr" aria-hidden="true" style={{ flex: "none", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                        ›
                      </span>
                      {"\n                  "}
                    </button>
                    {"\n                "}
                  </Fragment>
                ))}
              </Fragment>
              {"\n              "}
            </Fragment>
          ) : null}
          {"\n              "}
          {v.evInfoDetail ? (
            <Fragment key="5">
              {"\n                "}
              <div key="1" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img key="0" src={v.evdIcon} alt="" style={{ height: "44px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 44px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                <div key="1" style={{ display: "flex", flexDirection: "column" }}>
                  <h3 key="0|13.1dceh2t" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
                    <Fragment key="0">{""}{$text(v.evdName, 1)}{""}</Fragment>
                  </h3>
                  {"\n                  "}
                  {v.evdLive ? (
                    <Fragment key="2">
                      <span key="0|13.1g5ouyb" style={{ alignSelf: "flex-start", padding: "0 8px", background: "#4fae66", color: "#ffffff", borderRadius: "8px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "17px" }}>
                        <Fragment key="0">{""}{$text(v.evdNext, 1)}{""}</Fragment>
                      </span>
                    </Fragment>
                  ) : null}
                </div>
              </div>
              {"\n                "}
              <div key="3|38.1tb4mvr" style={{ padding: "6px 12px", background: "#eef7ff", border: "3px solid #3b2a52", borderRadius: "12px", fontSize: "20px", lineHeight: "1.2" }}>
                <b key="0|13.wuvb7q">
                  <Fragment key="0">{""}{$text(v.evdWhen, 1)}{""}</Fragment>
                </b>
                <br key="1" />
                <Fragment key="2">{""}{$text(v.evdRange, 1)}{""}</Fragment>
              </div>
              {"\n                "}
              <h4 key="5|19.1bxgasx" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                <Fragment key="0">{""}{$text(v.evdAboutTitle, 1)}{""}</Fragment>
              </h4>
              {"\n                "}
              <p key="7|14.hus4j3" style={{ margin: "0", fontSize: "20px", lineHeight: "1.2" }}>
                <Fragment key="0">{""}{$text(v.evdAbout, 1)}{""}</Fragment>
              </p>
              {"\n                "}
              <h4 key="9|17.1i6mt2c" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                <Fragment key="0">{""}{$text(v.evdTokTitle, 1)}{""}</Fragment>
              </h4>
              {"\n                "}
              <div key="11" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 12px", background: "#fff0f6", border: "3px solid #3b2a52", borderRadius: "12px" }}>
                <img key="0" src={v.evdTokIcon} alt="" style={{ height: "30px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                <span key="1|12.c3w8oy" style={{ fontSize: "19px", lineHeight: "1.15" }}>
                  <Fragment key="0">{""}{$text(v.evdTok, 1)}{""}</Fragment>
                </span>
              </div>
              {"\n                "}
              <h4 key="13|18.11efasw" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                <Fragment key="0">{""}{$text(v.evdShopTitle, 1)}{""}</Fragment>
              </h4>
              {"\n                "}
              <Fragment key="15">
                {$list(v.evdItems).map((di, $index) => (
                  <Fragment key={$index}>
                    {"\n                  "}
                    <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 10px", background: "#ffffff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
                      {"\n                    "}
                      <span key="1" style={{ flex: "none", width: "44px", display: "flex", justifyContent: "center" }}>
                        <img key="0" src={di?.icon} alt="" style={{ height: "28px", width: "auto", maxWidth: "44px", imageRendering: "crisp-edges" }} ref={$css("height: 28px; width: auto; max-width: 44px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      </span>
                      {"\n                    "}
                      <span key="3|52.34mkh5" style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexDirection: "column" }}>
                        <span key="0|13.13359wx" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "19px", lineHeight: "1.1" }}>
                          <Fragment key="0">{""}{$text(di?.name, 1)}{""}</Fragment>
                        </span>
                        <span key="1|13.15at8dr" style={{ fontSize: "17px", color: "#6b4f8a", lineHeight: "1.1" }}>
                          <Fragment key="0">{""}{$text(di?.desc, 1)}{""}</Fragment>
                        </span>
                      </span>
                      {"\n                    "}
                      <span key="5" style={{ flex: "none", display: "flex", alignItems: "center", gap: "4px", padding: "2px 8px", background: "#fff3c4", border: "2px solid #3b2a52", borderRadius: "8px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "19px" }}>
                        <span key="0|14.5q1tb7">
                          <Fragment key="0">{""}{$text(di?.price, 1)}{""}</Fragment>
                        </span>
                        <img key="1" src={v.evdTokIcon} alt={v.evdTokName} style={{ height: "18px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 18px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      </span>
                      {"\n                  "}
                    </div>
                    {"\n                "}
                  </Fragment>
                ))}
              </Fragment>
              {"\n                "}
              <button key="17|21.u8chgt" className="capy-btn" type="button" onClick={v.evInfoBack} style={{ alignSelf: "center", minHeight: "48px", padding: "4px 24px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                <Fragment key="0">{""}{$text(v.evInfoBackLabel, 1)}{""}</Fragment>
              </button>
              {"\n              "}
            </Fragment>
          ) : null}
          {"\n            "}
        </div>
        {"\n          "}
      </div>
      {"\n        "}
    </Fragment>
  ) : null;
}

export function EventPicker(v, host) {
  return v.evPickOpen ? (
    <Fragment key="23">
      {"\n          "}
      <div key="1" role="dialog" aria-modal="true" aria-label={v.evPickTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
        {"\n            "}
        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "460px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "10px" }}>
          {"\n              "}
          <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <h2 key="0|17.1cxtbdl" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.evPickTitle, 1)}{""}</Fragment>
            </h2>
            <button key="1" className="capy-btn" type="button" aria-label={v.codeClose} title={v.codeClose} onClick={v.closeEvPick} style={{ marginLeft: "auto", width: "46px", height: "46px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#ff5c6c", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52" }}>
              <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M0 0h2v1h-2zM5 0h2v1h-2zM1 1h2v1h-2zM4 1h2v1h-2zM2 2h3v1h-3zM3 3h1v1h-1zM2 4h3v1h-3zM1 5h2v1h-2zM4 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2z" fill="#ffffff" />
              </svg>
            </button>
          </div>
          {"\n              "}
          <p key="3|16.w3mblv" style={{ margin: "0", fontSize: "20px", lineHeight: "1.15", color: "#6b4f8a" }}>
            <Fragment key="0">{""}{$text(v.evPickInfo, 1)}{""}</Fragment>
          </p>
          {"\n              "}
          <Fragment key="5">
            {$list(v.evPickList).map((em, $index) => (
              <Fragment key={$index}>
                {"\n                "}
                {em?.on ? (
                  <Fragment key="1">
                    <button key="0|16.1s761rc" className="capy-btn" type="button" aria-pressed="true" onClick={em?.pick} style={{ background: "#a6e8b0", boxShadow: "0 4px 0 #3b2a52", width: "100%", minHeight: "48px", padding: "4px 14px", textAlign: "left", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                      <Fragment key="0">{"✓ "}{$text(em?.label, 1)}{""}</Fragment>
                    </button>
                  </Fragment>
                ) : null}
                {"\n                "}
                {em?.off ? (
                  <Fragment key="3">
                    <button key="0|14.1kp2i51" className="capy-btn" type="button" aria-pressed="false" onClick={em?.pick} style={{ background: "#fff0f6", boxShadow: "0 4px 0 #c9b6ff", width: "100%", minHeight: "48px", padding: "4px 14px", textAlign: "left", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                      <Fragment key="0">{""}{$text(em?.label, 1)}{""}</Fragment>
                    </button>
                  </Fragment>
                ) : null}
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
