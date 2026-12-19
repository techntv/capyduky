import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function Outfits(v, host) {
  return v.wearOpen ? (
    <Fragment key="13">
      {"\n          "}
      <div key="1" role="dialog" aria-modal="true" aria-label={v.wearTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
        {"\n            "}
        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "640px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "12px" }}>
          {"\n              "}
          <div key="1" style={{ position: "sticky", top: "-18px", zIndex: "2", margin: "-18px -22px 0", padding: "14px 16px 8px 22px", background: "#fff8ec", display: "flex", alignItems: "center", gap: "10px" }}>
            <svg key="0" width="30" height="28" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M1 0h3v1h-3zM6 0h3v1h-3zM0 1h10v3h-10zM2 4h6v5h-6z" fill="#3b2a52" />
              <path key="1" d="M1 1h2v2h-2zM7 1h2v2h-2zM3 1h4v1h-4zM3 2h4v6h-4zM2 2h1v1h-1zM7 2h1v1h-1z" fill="#ff9bb8" />
              <path key="2" d="M3 5h4v1h-4z" fill="#ffd36e" />
              <path key="3" d="M4 3h1v1h-1z" fill="#ffffff" />
            </svg>
            <h2 key="1|15.s0vqna" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.wearTitle, 1)}{""}</Fragment>
            </h2>
            <button key="2" className="capy-btn" type="button" aria-label={v.codeClose} title={v.codeClose} onClick={v.closeWear} style={{ marginLeft: "auto", width: "46px", height: "46px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#ff5c6c", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52" }}>
              <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M0 0h2v1h-2zM5 0h2v1h-2zM1 1h2v1h-2zM4 1h2v1h-2zM2 2h3v1h-3zM3 3h1v1h-1zM2 4h3v1h-3zM1 5h2v1h-2zM4 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2z" fill="#ffffff" />
              </svg>
            </button>
          </div>
          {"\n              "}
          <p key="3|14.1copk6o" style={{ margin: "0", fontSize: "21px", lineHeight: "1.15", color: "#6b4f8a" }}>
            <Fragment key="0">{""}{$text(v.wearInfo, 1)}{""}</Fragment>
          </p>
          {"\n              "}
          {v.hasSpr ? (
            <Fragment key="5">
              <div key="0" style={{ alignSelf: "center", padding: "34px 26px 10px", background: "#e8f6ff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
                {"\n                "}
                <div key="1" className="pv-box" style={{ position: "relative", width: "96px", height: "64px" }}>
                  {"\n                  "}
                  {v.pvHasAura ? (
                    <Fragment key="1">
                      <span key="0|42.k7mpb7" className="aura-ring" aria-hidden="true">
                        <i key="0" />
                        <i key="1" />
                        <i key="2" />
                        <i key="3" />
                        <i key="4" />
                        <i key="5" />
                      </span>
                    </Fragment>
                  ) : null}
                  <img key="2" src={v.pvCapy} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n                  "}
                  {v.pvHasFeet ? (
                    <Fragment key="4">
                      <img key="0" src={v.pvFeet} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n                  "}
                  {v.pvHasBody ? (
                    <Fragment key="6">
                      <img key="0" src={v.pvBody} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n                  "}
                  {v.pvHasBag ? (
                    <Fragment key="8">
                      <img key="0" src={v.pvBag} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n                  "}
                  {v.pvHasFace ? (
                    <Fragment key="10">
                      <img key="0" src={v.pvFace} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n                  "}
                  {v.pvHasHead ? (
                    <Fragment key="12">
                      <img key="0" className={`pv-hat ${v.pvHeadCls ?? ""}`} src={v.pvHead} alt="" style={{ position: "absolute", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n                "}
                </div>
                {"\n              "}
              </div>
            </Fragment>
          ) : null}
          {"\n              "}
          <div key="7" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(104px, 1fr))", gap: "10px" }}>
            {"\n                "}
            <Fragment key="1">
              {$list(v.wearTiles).map((t, $index) => (
                <Fragment key={$index}>
                  {"\n                  "}
                  {t?.head ? (
                    <Fragment key="1">
                      <h3 key="0|13.g5ijjt" style={{ gridColumn: "1 / -1", margin: "6px 0 -2px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", lineHeight: "1.1", color: "#3b2a52" }}>
                        <Fragment key="0">{""}{$text(t?.title, 1)}{""}</Fragment>
                      </h3>
                    </Fragment>
                  ) : null}
                  {"\n                  "}
                  {t?.tile ? (
                    <Fragment key="3">
                      <button key="0" className={`capy-btn wd-tile ${t?.cls ?? ""}`} type="button" aria-label={t?.aria} onClick={t?.tap} style={{ position: "relative", minHeight: "112px", padding: "8px 6px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", border: "4px solid #3b2a52", borderRadius: "14px", fontFamily: "'VT323', ui-monospace, monospace", lineHeight: "1.05" }}>
                        {"\n                    "}
                        <span key="1" style={{ height: "40px", display: "flex", alignItems: "center" }}>
                          {v.hasSpr ? (
                            <Fragment key="0">
                              <img key="0" className="wd-img" src={t?.icon} alt="" style={{ height: "34px", width: "auto", maxWidth: "92px", imageRendering: "crisp-edges" }} ref={$css("height: 34px; width: auto; max-width: 92px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </Fragment>
                          ) : null}
                        </span>
                        {"\n                    "}
                        {t?.owned ? (
                          <Fragment key="3">
                            {"\n                      "}
                            <span key="1|12.1btnprs" style={{ fontSize: "19px", textAlign: "center" }}>
                              <Fragment key="0">{""}{$text(t?.name, 1)}{""}</Fragment>
                            </span>
                            {"\n                      "}
                            <span key="3|13.vcaubc" className="wd-state" style={{ fontSize: "17px" }}>
                              <Fragment key="0">{""}{$text(t?.state, 1)}{""}</Fragment>
                            </span>
                            {"\n                    "}
                          </Fragment>
                        ) : null}
                        {"\n                    "}
                        {t?.locked ? (
                          <Fragment key="5">
                            <span key="0" style={{ position: "absolute", right: "6px", top: "6px" }}>
                              <svg key="0" width="18" height="20" viewBox="0 0 9 10" shape-rendering="crispEdges" aria-hidden="true">
                                <path key="0" d="M2 0h5v1h-5zM1 1h1v3h-1zM7 1h1v3h-1z" fill="#c9b6ff" />
                                <path key="1" d="M0 4h9v6h-9z" fill="#ffd36e" />
                                <path key="2" d="M0 4h9v1h-9zM0 9h9v1h-9zM0 4h1v6h-1zM8 4h1v6h-1z" fill="#d9a12b" />
                                <path key="3" d="M4 6h1v2h-1z" fill="#3b2a52" />
                              </svg>
                            </span>
                            <span key="1|3.37698i" style={{ fontSize: "18px", color: "#b9aed6" }}>
                              ???
                            </span>
                          </Fragment>
                        ) : null}
                        {"\n                  "}
                      </button>
                    </Fragment>
                  ) : null}
                  {"\n                "}
                </Fragment>
              ))}
            </Fragment>
            {"\n              "}
          </div>
          {"\n              "}
          {v.rcShow ? (
            <Fragment key="9">
              <div key="0" style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px", padding: "10px 12px", background: "#eef7ff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
                {"\n                "}
                <h3 key="1|13.1jefqrw" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                  <Fragment key="0">{""}{$text(v.rcTitle, 1)}{""}</Fragment>
                </h3>
                {"\n                "}
                <p key="3|12.1bd34uu" style={{ margin: "0", fontSize: "19px", lineHeight: "1.15", color: "#6b4f8a" }}>
                  <Fragment key="0">{""}{$text(v.rcInfo, 1)}{""}</Fragment>
                </p>
                {"\n                "}
                <div key="5" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {"\n                  "}
                  <Fragment key="1">
                    {$list(v.rcItems).map((ri, $index) => (
                      <Fragment key={$index}>
                        {"\n                    "}
                        {ri?.on ? (
                          <Fragment key="1">
                            <button key="0" className="capy-btn" type="button" aria-pressed="true" onClick={ri?.pick} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#a6e8b0", minHeight: "44px", padding: "2px 14px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <img key="0" src={ri?.icon} alt="" style={{ height: "20px", width: "auto", imageRendering: "pixelated" }} />
                              <Fragment key="1">{""}{$text(ri?.name, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n                    "}
                        {ri?.off ? (
                          <Fragment key="3">
                            <button key="0" className="capy-btn" type="button" aria-pressed="false" onClick={ri?.pick} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#fff8ec", minHeight: "44px", padding: "2px 14px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <img key="0" src={ri?.icon} alt="" style={{ height: "20px", width: "auto", imageRendering: "pixelated" }} />
                              <Fragment key="1">{""}{$text(ri?.name, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n                  "}
                      </Fragment>
                    ))}
                  </Fragment>
                  {"\n                "}
                </div>
                {"\n                "}
                <div key="7" style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                  {"\n                  "}
                  <Fragment key="1">
                    {$list(v.rcSwatches).map((sw, $index) => (
                      <Fragment key={$index}>
                        <button key="0" className={`capy-btn ${sw?.cls ?? ""}`} type="button" aria-label={sw?.aria} onClick={sw?.pick} />
                      </Fragment>
                    ))}
                  </Fragment>
                  {"\n                  "}
                  {v.rcHasPreview ? (
                    <Fragment key="3">
                      <img key="0" src={v.rcPreview} alt="" style={{ marginLeft: "6px", height: "34px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("margin-left: 6px; height: 34px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n                "}
                </div>
                {"\n                "}
                <div key="9" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {"\n                  "}
                  <button key="1|16.bs4ie0" className="capy-btn" type="button" onClick={v.rcPayTok} style={{ background: "#9fe8ff", minHeight: "44px", padding: "2px 14px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{""}{$text(v.rcTokLabel, 1)}{""}</Fragment>
                  </button>
                  {"\n                  "}
                  <button key="3|16.acp6df" className="capy-btn" type="button" onClick={v.rcPayGem} style={{ background: "#e3f4ff", minHeight: "44px", padding: "2px 14px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                    <Fragment key="0">{""}{$text(v.rcGemLabel, 1)}{""}</Fragment>
                  </button>
                  {"\n                "}
                </div>
                {"\n                "}
                {v.rcErr ? (
                  <Fragment key="11">
                    <p key="0|11.evtamp" role="status" style={{ margin: "0", padding: "2px 10px", background: "#ffd6e2", border: "3px solid #3b2a52", fontSize: "21px" }}>
                      <Fragment key="0">{""}{$text(v.rcMsg, 1)}{""}</Fragment>
                    </p>
                  </Fragment>
                ) : null}
                {"\n                "}
                {v.rcGood ? (
                  <Fragment key="13">
                    <p key="0|11.evtamp" role="status" style={{ margin: "0", padding: "2px 10px", background: "#a6e8b0", border: "3px solid #3b2a52", fontSize: "21px" }}>
                      <Fragment key="0">{""}{$text(v.rcMsg, 1)}{""}</Fragment>
                    </p>
                  </Fragment>
                ) : null}
                {"\n              "}
              </div>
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
