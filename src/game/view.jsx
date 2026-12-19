// Generated once by scripts/xdc-to-jsx.mjs from the <x-dc> template in legacy/index.html, then split by hand into
// src/game/screens/. Edit these files directly; the element-tree oracle (test/oracle.test.js) checks them against x-dc.
// <helmet> tags not rendered here (load them from index.html):
//   <link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&amp;family=VT323&amp;display=swap" rel="stylesheet">
// The <helmet> CSS is in public/game.css.
import React, { Fragment } from 'react';
import { $list, $text, $or, $css } from './jsx-helpers.jsx';
import { Login } from './screens/login.jsx';

// same elements and keys as x-dc's compiled template: tpl(v, host)
export function render(v, host) {
  v = v || {};
  return [
    null,
    <div key="1" className={`capy-root ${v.modeClass ?? ""} ${v.rootTheme ?? ""}`} onClick={v.uiSound} style={{ width: "1056px", height: "820px", margin: "0 auto", boxSizing: "border-box", padding: "32px 44px", background: "#fdf3ff", display: "flex", flexDirection: "column", gap: "20px", fontFamily: "'VT323', ui-monospace, monospace", color: "#3b2a52" }}>
      {"\n  "}
      {v.eggToast ? (
        <Fragment key="1">
          {"\n    "}
          <div key="1" role="status" className="capy-pop" style={{ position: "fixed", left: "50%", top: "24px", transform: "translateX(-50%)", zIndex: "50", display: "flex", alignItems: "center", gap: "12px", width: "max-content", maxWidth: "calc(100% - 32px)", boxSizing: "border-box", padding: "10px 18px", background: "#fff3c4", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", boxShadow: "0 6px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace" }}>
            {"\n      "}
            {v.hasSpr ? (
              <Fragment key="1">
                <img key="0" src={v.eggIcon} alt="" style={{ height: "40px", width: "auto", flex: "none", imageRendering: "crisp-edges" }} ref={$css("height: 40px; width: auto; flex: none; image-rendering: pixelated; image-rendering: crisp-edges")} />
              </Fragment>
            ) : null}
            {"\n      "}
            <span key="3|53.1f5bxc" style={{ display: "flex", flexDirection: "column" }}>
              <span key="0|14.4ey9yi" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px", lineHeight: "1.1" }}>
                <Fragment key="0">{""}{$text(v.eggTitle, 1)}{""}</Fragment>
              </span>
              <span key="1|13.y7va31" style={{ fontSize: "21px", lineHeight: "1.1" }}>
                <Fragment key="0">{""}{$text(v.eggText, 1)}{""}</Fragment>
              </span>
            </span>
            {"\n    "}
          </div>
          {"\n  "}
        </Fragment>
      ) : null}
      {"\n\n\n  "}
      <header key="3" className="capy-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
        {"\n    "}
        <div key="1" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {"\n      "}
          <div key="1" style={{ display: "flex", alignItems: "flex-end", gap: "14px" }}>
            {"\n        "}
            {v.hasSpr ? (
              <Fragment key="1">
                <img key="0" src={v.spr?.capy0} alt="" width="60" height="40" style={{ width: "60px", height: "40px", imageRendering: "crisp-edges", marginBottom: "2px" }} ref={$css("width: 60px; height: 40px; image-rendering: pixelated; image-rendering: crisp-edges; margin-bottom: 2px")} />
              </Fragment>
            ) : null}
            {"\n        "}
            <h1 key="3|10.phij82" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "46px", lineHeight: "1", letterSpacing: "1px", color: "#3b2a52", whiteSpace: "nowrap" }}>
              <Fragment key="0">{""}{$text(v.T?.k0, 1)}{""}</Fragment>
            </h1>
            {"\n        "}
            {v.hasSpr ? (
              <Fragment key="5">
                <img key="0" src={v.spr?.yuzu} alt="" width="30" height="30" style={{ width: "30px", height: "30px", imageRendering: "crisp-edges", marginBottom: "8px" }} ref={$css("width: 30px; height: 30px; image-rendering: pixelated; image-rendering: crisp-edges; margin-bottom: 8px")} />
              </Fragment>
            ) : null}
            {"\n      "}
          </div>
          {"\n      "}
          <p key="3|16.1dj6ur1" style={{ margin: "0", fontSize: "26px", lineHeight: "1", color: "#6b4f8a" }}>
            <Fragment key="0">{""}{$text(v.levelLabel, 1)}{""}</Fragment>
          </p>
          {"\n    "}
        </div>
        {"\n    "}
        <div key="3" style={{ display: "flex", alignItems: "flex-end", gap: "14px" }}>
          {"\n      "}
          {v.hasSpr ? (
            <Fragment key="1">
              <div key="0" aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: "4px" }}>
                <img key="0" src={v.spr?.flower} alt="" width="15" height="21" style={{ width: "15px", height: "21px", imageRendering: "crisp-edges" }} ref={$css("width: 15px; height: 21px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                <img key="1" src={v.spr?.mush} alt="" width="32" height="32" style={{ width: "32px", height: "32px", imageRendering: "crisp-edges" }} ref={$css("width: 32px; height: 32px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                <img key="2" src={v.spr?.flower2} alt="" width="15" height="21" style={{ width: "15px", height: "21px", imageRendering: "crisp-edges" }} ref={$css("width: 15px; height: 21px; image-rendering: pixelated; image-rendering: crisp-edges")} />
              </div>
            </Fragment>
          ) : null}
          {"\n      "}
          <p key="3|24.18oz5xs" style={{ margin: "0", fontSize: "20px", lineHeight: "1.1", color: "#6b4f8a", textAlign: "right", whiteSpace: "nowrap" }}>
            <Fragment key="0">{""}{$text(v.T?.k1, 1)}{""}</Fragment>
            <br key="1" />
            <Fragment key="2">{""}{$text(v.T?.k2, 1)}{""}</Fragment>
          </p>
          {"\n    "}
        </div>
        {"\n  "}
      </header>
      {"\n\n  "}
      <div key="5" className="capy-stage" ref={v.setStage} tabIndex="0" aria-label={v.T?.k82} onKeyDown={v.onKeyDown} onKeyUp={v.onKeyUp} onBlur={v.onBlur} onPointerDown={v.focusStage} style={{ position: "relative", width: "960px", height: "540px", boxSizing: "content-box", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #c9b6ff", background: "#d6f0ff", overflow: "hidden" }}>
        {"\n    "}
        <div key="1" ref={v.setHost} style={{ position: "absolute", inset: "0" }} />
        {"\n\n    "}
        <div key="3" className="capy-hud" style={{ position: "absolute", top: "14px", left: "14px", right: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", pointerEvents: "none" }}>
          {"\n      "}
          <div key="1" style={{ display: "flex", flexWrap: "wrap", gap: "10px", minWidth: "0" }}>
            {"\n        "}
            <div key="1|83.i5fs4d" className="capy-chip" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#fff8ec", border: "3px solid #3b2a52", fontSize: "30px", lineHeight: "1.1" }}>
              {"\n          "}
              <span key="1|10.phkuet" style={{ color: "#6b4f8a" }}>
                <Fragment key="0">{""}{$text(v.T?.k3, 1)}{""}</Fragment>
              </span>
              {"\n          "}
              <span key="3|16.19c8qn5">
                <Fragment key="0">{""}{$text(v.levelNum, 1)}{"/5"}</Fragment>
              </span>
              {"\n        "}
            </div>
            {"\n        "}
            {v.onlineChip ? (
              <Fragment key="3">
                {"\n          "}
                <div key="1|46.fgcbap" className="capy-chip" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#dff5e3", border: "3px solid #3b2a52", fontSize: "26px", lineHeight: "1.1" }}>
                  <span key="0" aria-hidden="true" style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#4fae66", boxShadow: "0 0 6px #4fae66" }} />
                  <span key="1|20.1r7gxz7">
                    <Fragment key="0">{""}{$text(v.onlineChipText, 1)}{""}</Fragment>
                  </span>
                </div>
                {"\n        "}
              </Fragment>
            ) : null}
            {"\n        "}
            {v.tokOn ? (
              <Fragment key="5">
                {"\n          "}
                <div key="1" className="capy-chip" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#ffc4dd", border: "3px solid #3b2a52", fontSize: "30px", lineHeight: "1.1" }}>
                  {"\n            "}
                  {v.hasSpr ? (
                    <Fragment key="1">
                      <img key="0" src={v.candleIcon} alt="" style={{ height: "26px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 26px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n            "}
                  <span key="3|17.tuljw4">
                    <Fragment key="0">{""}{$text(v.candlesText, 1)}{""}</Fragment>
                  </span>
                  {"\n          "}
                </div>
                {"\n        "}
              </Fragment>
            ) : null}
            {"\n        "}
            {v.hasDnMsg ? (
              <Fragment key="7">
                {"\n          "}
                <div key="1|11.16e7u32" className="capy-chip" role="status" style={{ padding: "2px 12px", background: "#e3d9ff", border: "3px solid #3b2a52", fontSize: "24px", lineHeight: "1.1", whiteSpace: "nowrap" }}>
                  <Fragment key="0">{""}{$text(v.dnMsg, 1)}{""}</Fragment>
                </div>
                {"\n        "}
              </Fragment>
            ) : null}
            {"\n        "}
            {v.hasPower ? (
              <Fragment key="9">
                {"\n          "}
                <div key="1" className="capy-chip" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#ffe27a", border: "3px solid #3b2a52", fontSize: "30px", lineHeight: "1.1", whiteSpace: "nowrap" }}>
                  {"\n            "}
                  <svg key="1" width="22" height="22" viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true">
                    <path key="0" d="M5 0h1v2h-1zM4 2h3v1h-3zM0 3h11v1h-11zM1 4h9v1h-9zM2 5h7v2h-7zM1 7h4v1h-4zM6 7h4v1h-4zM1 8h3v1h-3zM7 8h3v1h-3zM0 9h2v1h-2zM9 9h2v1h-2z" fill="#3b2a52" />
                  </svg>
                  {"\n            "}
                  <span key="3|15.1uhnkfb">
                    <Fragment key="0">{""}{$text(v.powerText, 1)}{""}</Fragment>
                  </span>
                  {"\n          "}
                </div>
                {"\n        "}
              </Fragment>
            ) : null}
            {"\n      "}
          </div>
          {"\n      "}
          <div key="3" className="capy-chip" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "#fff8ec", border: "3px solid #3b2a52" }} aria-label={v.T?.k83}>
            {"\n        "}
            <Fragment key="1">
              {$list(v.hearts).map((h, $index) => (
                <Fragment key={$index}>
                  {"\n          "}
                  {h?.full ? (
                    <Fragment key="1">
                      {"\n            "}
                      <svg key="1" width="28" height="24" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#ff7aa2" />
                        <path key="1" d="M1 1h1v1h-1z" fill="#ffffff" />
                      </svg>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {h?.half ? (
                    <Fragment key="3">
                      {"\n            "}
                      <svg key="1" width="28" height="24" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#e3d6f5" />
                        <path key="1" d="M1 0h2v1h-2zM0 1h3v2h-3zM1 3h2v1h-2zM2 4h1v1h-1z" fill="#ff7aa2" />
                        <path key="2" d="M1 1h1v1h-1z" fill="#ffffff" />
                      </svg>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {h?.empty ? (
                    <Fragment key="5">
                      {"\n            "}
                      <svg key="1" width="28" height="24" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#e3d6f5" />
                      </svg>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                </Fragment>
              ))}
            </Fragment>
            {"\n      "}
          </div>
          {"\n    "}
        </div>
        {"\n\n    "}
        {v.isTitle ? (
          <Fragment key="5">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.28)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "600px", boxSizing: "border-box", padding: "20px 30px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #9b84e8", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center", textAlign: "center" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  {v.hasSpr ? (
                    <Fragment key="0">
                      <img key="0" src={v.spr?.capy0} alt="" width="48" height="32" style={{ width: "48px", height: "32px", imageRendering: "crisp-edges" }} ref={$css("width: 48px; height: 32px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  <h2 key="1|10.phlm52" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "32px", lineHeight: "1.1", color: "#3b2a52" }}>
                    <Fragment key="0">{""}{$text(v.T?.k4, 1)}{""}</Fragment>
                  </h2>
                  {v.hasSpr ? (
                    <Fragment key="2">
                      <img key="0" src={v.spr?.yuzu} alt="" width="20" height="20" style={{ width: "20px", height: "20px", imageRendering: "crisp-edges" }} ref={$css("width: 20px; height: 20px; image-rendering: pixelated; image-rendering: crisp-edges; ")} />
                    </Fragment>
                  ) : null}
                </div>
                {"\n          "}
                <p key="3|10.phmdvb" style={{ margin: "0", fontSize: "23px", lineHeight: "1.15", color: "#3b2a52", textWrap: "pretty" }}>
                  <Fragment key="0">{""}{$text(v.T?.k5, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <p key="5|30.46je7m" style={{ margin: "0", fontSize: "21px", lineHeight: "1.15", color: "#6b4f8a", textWrap: "pretty" }}>
                  <Fragment key="0">{""}{$text(v.T?.k6, 1)}{" "}</Fragment>
                  <b key="1|1.3t2c" style={{ fontWeight: "400", padding: "0 5px", background: "#ffe27a", border: "2px solid #3b2a52", color: "#3b2a52" }}>
                    ?
                  </b>
                  <Fragment key="2">{" "}{$text(v.T?.k7, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <button key="7|10.phop22" className="capy-btn" type="button" onClick={v.startNew} style={{ marginTop: "4px", minHeight: "52px", padding: "6px 28px", background: "#ff9bb8", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                  <Fragment key="0">{""}{$text(v.T?.k8, 1)}{""}</Fragment>
                </button>
                {"\n          "}
                <div key="9" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "21px", color: "#6b4f8a" }}>
                  {"\n            "}
                  <span key="1|10.phpgsb">
                    <Fragment key="0">{""}{$text(v.T?.k9, 1)}{""}</Fragment>
                  </span>
                  {"\n            "}
                  <Fragment key="3">
                    {$list(v.picks).map((lv, $index) => (
                      <Fragment key={$index}>
                        {"\n              "}
                        {lv?.open ? (
                          <Fragment key="1">
                            {"\n                "}
                            <button key="1|12.pcbaet" className="capy-btn" type="button" aria-label={lv?.aria} onClick={lv?.pick} style={{ width: "44px", height: "44px", padding: "0", background: "#e8deff", color: "#3b2a52", border: "3px solid #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                              <Fragment key="0">{""}{$text(lv?.num, 1)}{""}</Fragment>
                            </button>
                            {"\n              "}
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {lv?.locked ? (
                          <Fragment key="3">
                            {"\n                "}
                            <button key="1" type="button" disabled aria-label={lv?.aria} style={{ width: "44px", height: "44px", padding: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "#ece6f5", border: "3px dashed #9b84e8", cursor: "not-allowed" }}>
                              {"\n                  "}
                              <svg key="1" width="14" height="16" viewBox="0 0 7 8" shape-rendering="crispEdges" aria-hidden="true">
                                <path key="0" d="M2 0h3v1h-3zM1 1h1v2h-1zM5 1h1v2h-1zM0 3h7v5h-7z" fill="#6b4f8a" />
                                <path key="1" d="M3 5h1v2h-1z" fill="#ece6f5" />
                              </svg>
                              {"\n                "}
                            </button>
                            {"\n              "}
                          </Fragment>
                        ) : null}
                        {"\n            "}
                      </Fragment>
                    ))}
                  </Fragment>
                  {"\n          "}
                </div>
                {"\n          "}
                <p key="11|11.1nqqlc3" style={{ margin: "0", fontSize: "19px", color: "#6b4f8a" }}>
                  <Fragment key="0">{""}{$text(v.T?.k10, 1)}{""}</Fragment>
                </p>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.isIntro ? (
          <Fragment key="7">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.28)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "500px", boxSizing: "border-box", padding: "26px 32px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #9b84e8", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center", textAlign: "center" }}>
                {"\n          "}
                <p key="1|11.1nqrd2c" style={{ margin: "0", fontSize: "22px", color: "#6b4f8a" }}>
                  <Fragment key="0">{""}{$text(v.T?.k11, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <div key="3" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  {v.hasSpr ? (
                    <Fragment key="0">
                      <img key="0" src={v.spr?.capy0} alt="" width="48" height="32" style={{ width: "48px", height: "32px", imageRendering: "crisp-edges" }} ref={$css("width: 48px; height: 32px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  <h2 key="1|15.144lbhq" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", lineHeight: "1.1", color: "#3b2a52" }}>
                    <Fragment key="0">{""}{$text(v.levelName, 1)}{""}</Fragment>
                  </h2>
                  {v.hasSpr ? (
                    <Fragment key="2">
                      <img key="0" src={v.spr?.flower} alt="" width="15" height="21" style={{ width: "15px", height: "21px", imageRendering: "crisp-edges" }} ref={$css("width: 15px; height: 21px; image-rendering: pixelated; image-rendering: crisp-edges; ")} />
                    </Fragment>
                  ) : null}
                </div>
                {"\n          "}
                <p key="5|15.16c99yk" style={{ margin: "0", fontSize: "23px", lineHeight: "1.15", textWrap: "pretty" }}>
                  <Fragment key="0">{""}{$text(v.levelDesc, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <div key="7" style={{ width: "100%", display: "flex", flexDirection: "column", gap: "6px", padding: "10px 14px", boxSizing: "border-box", background: "#f6efff", border: "3px solid #3b2a52" }}>
                  {"\n            "}
                  <Fragment key="1">
                    {$list(v.monsters).map((m, $index) => (
                      <Fragment key={$index}>
                        {"\n              "}
                        <div key="1" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "23px" }}>
                          {"\n                "}
                          <span key="1" style={{ display: "flex", alignItems: "center", gap: "10px", textAlign: "left" }}>
                            <span key="0" style={{ width: "44px", display: "flex", justifyContent: "center", flex: "none" }}>
                              {v.hasSpr ? (
                                <Fragment key="0">
                                  <img key="0" src={m?.img} alt="" style={{ height: "34px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 34px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                </Fragment>
                              ) : null}
                            </span>
                            <Fragment key="1">{""}{$text(m?.name, 1)}{""}</Fragment>
                          </span>
                          {"\n                "}
                          {m?.danger ? (
                            <Fragment key="3">
                              {"\n                  "}
                              <span key="1|12.153b2p" style={{ padding: "0 8px", background: "#ff7aa2", border: "2px solid #3b2a52", whiteSpace: "nowrap" }}>
                                <Fragment key="0">{""}{$text(m?.loss, 1)}{""}</Fragment>
                              </span>
                              {"\n                "}
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          {m?.normal ? (
                            <Fragment key="5">
                              {"\n                  "}
                              <span key="1|12.153b2p" style={{ padding: "0 8px", background: "#e8deff", border: "2px solid #3b2a52", whiteSpace: "nowrap" }}>
                                <Fragment key="0">{""}{$text(m?.loss, 1)}{""}</Fragment>
                              </span>
                              {"\n                "}
                            </Fragment>
                          ) : null}
                          {"\n              "}
                        </div>
                        {"\n            "}
                      </Fragment>
                    ))}
                  </Fragment>
                  {"\n            "}
                  <p key="3|11.1nqs4sl" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a", textAlign: "left" }}>
                    <Fragment key="0">{""}{$text(v.T?.k12, 1)}{""}</Fragment>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                {v.hasEvent ? (
                  <Fragment key="9">
                    <p key="0|12.1uxb9j7" className={`ev-chip ev-${v.evKey ?? ""}`} style={{ margin: "0", padding: "2px 10px", fontSize: "21px", border: "2px solid #3b2a52" }}>
                      <Fragment key="0">{""}{$text(v.evHint, 1)}{""}</Fragment>
                    </p>
                  </Fragment>
                ) : null}
                {"\n          "}
                <p key="11|11.1nqswiu" style={{ margin: "0", fontSize: "21px", color: "#6b4f8a" }}>
                  <Fragment key="0">{""}{$text(v.T?.k13, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <div key="13" style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
                  {"\n            "}
                  <button key="1|11.1nqto93" className="capy-btn" type="button" onClick={v.enterLevel} style={{ minHeight: "52px", padding: "6px 28px", background: "#ff9bb8", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k14, 1)}{""}</Fragment>
                  </button>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.isShop ? (
          <Fragment key="9">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.36)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "700px", boxSizing: "border-box", padding: "14px 22px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #ffd36e", display: "flex", flexDirection: "column", gap: "8px" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                  {"\n            "}
                  <div key="1" role="tablist" style={{ display: "flex", gap: "8px" }}>
                    {"\n              "}
                    <Fragment key="1">
                      {$list(v.shopTabs).map((tb, $index) => (
                        <Fragment key={$index}>
                          {"\n                "}
                          {tb?.on ? (
                            <Fragment key="1">
                              <button key="0|14.v5vyyh" className="capy-btn" type="button" role="tab" aria-selected="true" onClick={tb?.fn} style={{ minHeight: "44px", padding: "2px 16px", background: "#ffe27a", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", whiteSpace: "nowrap" }}>
                                <Fragment key="0">{""}{$text(tb?.label, 1)}{""}</Fragment>
                              </button>
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          {tb?.off ? (
                            <Fragment key="3">
                              <button key="0|14.v5vyyh" className="capy-btn" type="button" role="tab" aria-selected="false" onClick={tb?.fn} style={{ minHeight: "44px", padding: "2px 16px", background: "#f6efff", color: "#6b4f8a", border: "3px solid #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", whiteSpace: "nowrap" }}>
                                <Fragment key="0">{""}{$text(tb?.label, 1)}{""}</Fragment>
                              </button>
                            </Fragment>
                          ) : null}
                          {"\n              "}
                        </Fragment>
                      ))}
                    </Fragment>
                    {"\n            "}
                  </div>
                  {"\n            "}
                  {v.isYuzuTab ? (
                    <Fragment key="3">
                      <div key="0" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#ffe27a", border: "3px solid #3b2a52", fontSize: "28px", lineHeight: "1.1" }}>
                        {"\n              "}
                        <svg key="1" width="22" height="22" viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">
                          <path key="0" d="M2 0h1v1h-1z" fill="#3b2a52" />
                          <path key="1" d="M3 0h2v1h-2z" fill="#5cbf74" />
                          <path key="2" d="M1 1h4v1h-4zM0 2h6v3h-6zM1 5h4v1h-4z" fill="#ffad42" />
                          <path key="3" d="M1 2h1v1h-1z" fill="#ffe27a" />
                        </svg>
                        {"\n              "}
                        <span key="3|16.6xr0bn">
                          <Fragment key="0">{""}{$text(v.walletText, 1)}{""}</Fragment>
                        </span>
                        {"\n            "}
                      </div>
                    </Fragment>
                  ) : null}
                  {"\n            "}
                  {v.isXuTab ? (
                    <Fragment key="5">
                      <div key="0" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#fff3c4", border: "3px solid #3b2a52", fontSize: "28px", lineHeight: "1.1" }}>
                        <svg key="0" width="22" height="22" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                          <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                          <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                          <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                          <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                        </svg>
                        <span key="1|13.7uwb8i">
                          <Fragment key="0">{""}{$text(v.xuLabel, 1)}{""}</Fragment>
                        </span>
                      </div>
                    </Fragment>
                  ) : null}
                  {"\n            "}
                  {v.isBdayTab ? (
                    <Fragment key="7">
                      {v.bdayOn ? (
                        <Fragment key="0">
                          <div key="0" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#ffc4dd", border: "3px solid #3b2a52", fontSize: "28px", lineHeight: "1.1" }}>
                            {"\n              "}
                            {v.hasSpr ? (
                              <Fragment key="1">
                                <img key="0" src={v.candleIcon} alt="" style={{ height: "24px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 24px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                              </Fragment>
                            ) : null}
                            {"\n              "}
                            <span key="3|18.5jok33">
                              <Fragment key="0">{""}{$text(v.candlesLabel, 1)}{""}</Fragment>
                            </span>
                            {"\n            "}
                          </div>
                        </Fragment>
                      ) : null}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                </div>
                {"\n          "}
                {v.isYuzuTab ? (
                  <Fragment key="3">
                    <p key="0|14.1d08ret" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a" }}>
                      <Fragment key="0">{""}{$text(v.shopNote, 1)}{""}</Fragment>
                    </p>
                  </Fragment>
                ) : null}
                {"\n          "}
                {v.isXuTab ? (
                  <Fragment key="5">
                    {"\n            "}
                    <p key="1|12.11atza0" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a" }}>
                      <Fragment key="0">{""}{$text(v.xuNote, 1)}{""}</Fragment>
                    </p>
                    {"\n            "}
                    <div key="3" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", padding: "14px", background: "#fff3c4", border: "3px solid #3b2a52", fontSize: "30px" }}>
                      {"\n              "}
                      <span key="1" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <svg key="0" width="30" height="30" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                          <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                          <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                          <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                          <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                        </svg>
                        <span key="1|13.7uwb8i">
                          <Fragment key="0">{""}{$text(v.xuLabel, 1)}{""}</Fragment>
                        </span>
                      </span>
                      {"\n              "}
                      <span key="3|1.3znb" aria-hidden="true">
                        →
                      </span>
                      {"\n              "}
                      <span key="5" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <svg key="0" width="30" height="30" viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">
                          <path key="0" d="M2 0h1v1h-1z" fill="#3b2a52" />
                          <path key="1" d="M3 0h2v1h-2z" fill="#5cbf74" />
                          <path key="2" d="M1 1h4v1h-4zM0 2h6v3h-6zM1 5h4v1h-4z" fill="#ffad42" />
                          <path key="3" d="M1 2h1v1h-1z" fill="#ffe27a" />
                        </svg>
                        <span key="1|21.1mj3twg">
                          <Fragment key="0">{""}{$text(v.walletText, 1)}{" yuzu"}</Fragment>
                        </span>
                      </span>
                      {"\n            "}
                    </div>
                    {"\n            "}
                    <div key="5" style={{ position: "relative", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                      {"\n              "}
                      <button key="1|10.1m7axcl" className="capy-btn" type="button" onClick={v.xu1} style={{ background: "#fff8ec", minHeight: "52px", padding: "4px 18px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", whiteSpace: "nowrap" }}>
                        <Fragment key="0">{""}{$text(v.xuB1, 1)}{""}</Fragment>
                      </button>
                      {"\n              "}
                      <button key="3|11.2v98th" className="capy-btn" type="button" onClick={v.xu10} style={{ background: "#ffe27a", minHeight: "52px", padding: "4px 18px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", whiteSpace: "nowrap" }}>
                        <Fragment key="0">{""}{$text(v.xuB10, 1)}{""}</Fragment>
                      </button>
                      {"\n              "}
                      <button key="5|12.z73f5p" className="capy-btn" type="button" onClick={v.xuAll} style={{ background: "#a6e8b0", minHeight: "52px", padding: "4px 18px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", whiteSpace: "nowrap" }}>
                        <Fragment key="0">{""}{$text(v.xuBAll, 1)}{""}</Fragment>
                      </button>
                      {"\n            "}
                    </div>
                    {"\n            "}
                    {v.xuMsgShow ? (
                      <Fragment key="7">
                        <p key="0|11.bbc3qh" className="capy-pop" role="status" style={{ margin: "0", alignSelf: "center", padding: "2px 14px", background: "#ff9bb8", border: "3px solid #3b2a52", fontSize: "24px" }}>
                          <Fragment key="0">{""}{$text(v.xuMsg, 1)}{""}</Fragment>
                        </p>
                      </Fragment>
                    ) : null}
                    {"\n          "}
                  </Fragment>
                ) : null}
                {"\n          "}
                {v.isBdayTab ? (
                  <Fragment key="7">
                    <p key="0|14.1e62k7f" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a" }}>
                      <Fragment key="0">{""}{$text(v.bdayNote, 1)}{""}</Fragment>
                    </p>
                    {"\n          "}
                    <div key="2" style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      {"\n            "}
                      <Fragment key="1">
                        {$list(v.bdayShop).map((it, $index) => (
                          <Fragment key={$index}>
                            {"\n              "}
                            <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "4px 6px 4px 12px", background: "#fff0f6", border: "3px solid #3b2a52" }}>
                              {"\n                "}
                              <div key="1" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                {"\n                "}
                                <span key="1" style={{ width: "40px", display: "flex", justifyContent: "center", flex: "none" }}>
                                  {v.hasSpr ? (
                                    <Fragment key="0">
                                      <img key="0" src={it?.icon} alt="" style={{ height: "30px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                    </Fragment>
                                  ) : null}
                                </span>
                                {"\n                "}
                                <div key="3|107.ulebqf" style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                                  {"\n                  "}
                                  <span key="1|13.192frxd" style={{ fontSize: "23px", lineHeight: "1.05" }}>
                                    <Fragment key="0">{""}{$text(it?.name, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                  "}
                                  <span key="3|13.1ba3qe7" style={{ fontSize: "19px", lineHeight: "1.05", color: "#6b4f8a" }}>
                                    <Fragment key="0">{""}{$text(it?.desc, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                "}
                                </div>
                                {"\n                "}
                              </div>
                              {"\n                "}
                              <div key="3" style={{ position: "relative", display: "flex" }}>
                                {"\n                  "}
                                {it?.canBuy ? (
                                  <Fragment key="1">
                                    {"\n                    "}
                                    <button key="1|17.12uax8w" className="capy-btn" type="button" aria-label={it?.aria} onClick={it?.buy} style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#ffc4dd", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                                      <Fragment key="0">{""}{$text(it?.buyLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.short ? (
                                  <Fragment key="3">
                                    {"\n                    "}
                                    <button key="1|17.12uax8w" className="capy-btn" type="button" aria-label={it?.aria} onClick={it?.buy} style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#ece6f5", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                                      <Fragment key="0">{""}{$text(it?.buyLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.wearing ? (
                                  <Fragment key="5">
                                    {"\n                    "}
                                    <button key="1|18.1twsy4v" className="capy-btn" type="button" aria-pressed="true" onClick={it?.wear} style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#a6e8b0", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                                      <Fragment key="0">{""}{$text(it?.wearLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.notWearing ? (
                                  <Fragment key="7">
                                    {"\n                    "}
                                    <button key="1|18.1twsy4v" className="capy-btn" type="button" aria-pressed="false" onClick={it?.wear} style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                                      <Fragment key="0">{""}{$text(it?.wearLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.showMsg ? (
                                  <Fragment key="9">
                                    {"\n                    "}
                                    <span key="1|12.9ocssn" className="capy-pop" role="status" style={{ position: "absolute", right: "calc(100% + 10px)", top: "4px", whiteSpace: "nowrap", padding: "2px 12px", background: "#ff7aa2", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontSize: "24px", lineHeight: "1.1", pointerEvents: "none" }}>
                                      <Fragment key="0">{""}{$text(it?.msg, 1)}{""}</Fragment>
                                    </span>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                "}
                              </div>
                              {"\n              "}
                            </div>
                            {"\n            "}
                          </Fragment>
                        ))}
                      </Fragment>
                      {"\n          "}
                    </div>
                  </Fragment>
                ) : null}
                {"\n          "}
                {v.isYuzuTab ? (
                  <Fragment key="9">
                    <div key="0" style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      {"\n            "}
                      <Fragment key="1">
                        {$list(v.shop).map((it, $index) => (
                          <Fragment key={$index}>
                            {"\n              "}
                            <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "4px 6px 4px 12px", background: "#f6efff", border: "3px solid #3b2a52" }}>
                              {"\n                "}
                              <div key="1" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                {"\n                "}
                                <span key="1" style={{ width: "40px", display: "flex", justifyContent: "center", flex: "none" }}>
                                  {v.hasSpr ? (
                                    <Fragment key="0">
                                      <img key="0" src={it?.icon} alt="" style={{ height: "30px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                    </Fragment>
                                  ) : null}
                                </span>
                                {"\n                "}
                                <div key="3|107.ulebqf" style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                                  {"\n                  "}
                                  <span key="1|13.192frxd" style={{ fontSize: "23px", lineHeight: "1.05" }}>
                                    <Fragment key="0">{""}{$text(it?.name, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                  "}
                                  <span key="3|13.1ba3qe7" style={{ fontSize: "19px", lineHeight: "1.05", color: "#6b4f8a" }}>
                                    <Fragment key="0">{""}{$text(it?.desc, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                "}
                                </div>
                                {"\n                "}
                              </div>
                              {"\n                "}
                              <div key="3" style={{ position: "relative", display: "flex" }}>
                                {"\n                  "}
                                {it?.canBuy ? (
                                  <Fragment key="1">
                                    {"\n                    "}
                                    <button key="1|17.12uax8w" className="capy-btn" type="button" aria-label={it?.aria} onClick={it?.buy} style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#ffe27a", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                                      <Fragment key="0">{""}{$text(it?.buyLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.short ? (
                                  <Fragment key="3">
                                    {"\n                    "}
                                    <button key="1|17.12uax8w" className="capy-btn" type="button" aria-label={it?.aria} onClick={it?.buy} style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#ece6f5", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap" }}>
                                      <Fragment key="0">{""}{$text(it?.buyLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.owned ? (
                                  <Fragment key="5">
                                    {"\n                    "}
                                    <span key="1|11.1nqv7pl" style={{ minWidth: "150px", boxSizing: "border-box", padding: "8px 12px", textAlign: "center", background: "#a6e8b0", border: "3px solid #3b2a52", fontSize: "23px" }}>
                                      <Fragment key="0">{""}{$text(v.T?.k16, 1)}{""}</Fragment>
                                    </span>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.full ? (
                                  <Fragment key="7">
                                    {"\n                    "}
                                    <button key="1|18.wdvheb" type="button" disabled style={{ minWidth: "150px", minHeight: "44px", padding: "2px 12px", background: "#ece6f5", color: "#6b4f8a", border: "3px dashed #9b84e8", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", whiteSpace: "nowrap", cursor: "not-allowed" }}>
                                      <Fragment key="0">{""}{$text(it?.fullLabel, 1)}{""}</Fragment>
                                    </button>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                  "}
                                {it?.showMsg ? (
                                  <Fragment key="9">
                                    {"\n                    "}
                                    <span key="1|12.9ocssn" className="capy-pop" role="status" style={{ position: "absolute", right: "calc(100% + 10px)", top: "4px", whiteSpace: "nowrap", padding: "2px 12px", background: "#ff7aa2", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontSize: "24px", lineHeight: "1.1", pointerEvents: "none" }}>
                                      <Fragment key="0">{""}{$text(it?.msg, 1)}{""}</Fragment>
                                    </span>
                                    {"\n                  "}
                                  </Fragment>
                                ) : null}
                                {"\n                "}
                              </div>
                              {"\n              "}
                            </div>
                            {"\n            "}
                          </Fragment>
                        ))}
                      </Fragment>
                      {"\n          "}
                    </div>
                  </Fragment>
                ) : null}
                {"\n          "}
                <button key="11|11.1nqvzfu" className="capy-btn" type="button" onClick={v.closeShop} style={{ alignSelf: "center", minHeight: "48px", padding: "4px 28px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                  <Fragment key="0">{""}{$text(v.T?.k17, 1)}{""}</Fragment>
                </button>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.isSettings ? (
          <Fragment key="11">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.36)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "620px", boxSizing: "border-box", padding: "20px 26px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #9b84e8", display: "flex", flexDirection: "column", gap: "10px" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  {v.hasSpr ? (
                    <Fragment key="0">
                      <img key="0" src={v.spr?.capy0} alt="" width="36" height="24" style={{ width: "36px", height: "24px", imageRendering: "crisp-edges" }} ref={$css("width: 36px; height: 24px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  <h2 key="1|11.1nqwr63" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.1", color: "#3b2a52" }}>
                    <Fragment key="0">{""}{$text(v.T?.k18, 1)}{""}</Fragment>
                  </h2>
                </div>
                {"\n          "}
                {v.pickTrack ? (
                  <Fragment key="3">
                    {"\n            "}
                    <p key="1|11.1nqxiwc" style={{ margin: "0", fontSize: "22px", color: "#6b4f8a" }}>
                      <Fragment key="0">{""}{$text(v.T?.k19, 1)}{""}</Fragment>
                    </p>
                    {"\n            "}
                    <div key="3" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {"\n              "}
                      <Fragment key="1">
                        {$list(v.trackList).map((tk, $index) => (
                          <Fragment key={$index}>
                            {"\n                "}
                            {tk?.current ? (
                              <Fragment key="1">
                                {"\n                  "}
                                <button key="1|90.itvb1g" className="capy-btn" type="button" aria-pressed="true" onClick={tk?.pick} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", textAlign: "left" }}>
                                  {"\n                    "}
                                  <span key="1|13.1en048z">
                                    <Fragment key="0">{""}{$text(tk?.name, 1)}{""}</Fragment>
                                  </span>
                                  <span key="2|11.1nrg0ec">
                                    <Fragment key="0">{""}{$text(v.T?.k20, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                  "}
                                </button>
                                {"\n                "}
                              </Fragment>
                            ) : null}
                            {"\n                "}
                            {tk?.other ? (
                              <Fragment key="3">
                                {"\n                  "}
                                <button key="1|92.13tzglt" className="capy-btn" type="button" aria-pressed="false" onClick={tk?.pick} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", minHeight: "44px", padding: "2px 14px", background: "#f6efff", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "23px", textAlign: "left" }}>
                                  {"\n                    "}
                                  <span key="1|13.1en048z">
                                    <Fragment key="0">{""}{$text(tk?.name, 1)}{""}</Fragment>
                                  </span>
                                  <span key="2|13.12dough" style={{ color: "#6b4f8a" }}>
                                    <Fragment key="0">{""}{$text(tk?.mood, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                  "}
                                </button>
                                {"\n                "}
                              </Fragment>
                            ) : null}
                            {"\n              "}
                          </Fragment>
                        ))}
                      </Fragment>
                      {"\n            "}
                    </div>
                    {"\n            "}
                    <button key="5|11.1nrgs4l" className="capy-btn" type="button" onClick={v.closeTracks} style={{ alignSelf: "center", minHeight: "44px", padding: "2px 20px", background: "#e8deff", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px" }}>
                      <Fragment key="0">{""}{$text(v.T?.k21, 1)}{""}</Fragment>
                    </button>
                    {"\n          "}
                  </Fragment>
                ) : null}
                {"\n          "}
                {v.notPickTrack ? (
                  <Fragment key="5">
                    {"\n          "}
                    <div key="1" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52" }}>
                      {"\n            "}
                      <span key="1|17.16o7tl" style={{ fontSize: "24px" }}>
                        <Fragment key="0">{""}{$text(v.T?.langLabel, 1)}{""}</Fragment>
                      </span>
                      {"\n            "}
                      <div key="3" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {v.isVi ? (
                          <Fragment key="0">
                            <button key="0|12.1ngyvc3" className="capy-btn" type="button" aria-pressed="true" onClick={v.useVi} style={{ minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              ✓ Tiếng Việt
                            </button>
                            <button key="1|7.1kerlu7" className="capy-btn" type="button" aria-pressed="false" onClick={v.useEn} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              English
                            </button>
                          </Fragment>
                        ) : null}
                        {v.isEn ? (
                          <Fragment key="1">
                            <button key="0|10.mw4i34" className="capy-btn" type="button" aria-pressed="false" onClick={v.useVi} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              Tiếng Việt
                            </button>
                            <button key="1|9.1p509fm" className="capy-btn" type="button" aria-pressed="true" onClick={v.useEn} style={{ minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              ✓ English
                            </button>
                          </Fragment>
                        ) : null}
                      </div>
                      {"\n          "}
                    </div>
                    {"\n          "}
                    <div key="3" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52" }}>
                      {"\n            "}
                      <span key="1|11.1nrhjuu" style={{ fontSize: "24px" }}>
                        <Fragment key="0">{""}{$text(v.T?.k22, 1)}{""}</Fragment>
                      </span>
                      {"\n            "}
                      <div key="3" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {v.isDesktop ? (
                          <Fragment key="0">
                            <button key="0|11.1nribl3" className="capy-btn" type="button" aria-pressed="true" onClick={v.useDesktop} style={{ minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k23, 1)}{""}</Fragment>
                            </button>
                            <button key="1|11.1nrj3bc" className="capy-btn" type="button" aria-pressed="false" onClick={v.useMobile} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k24, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {v.isDesktopNot ? (
                          <Fragment key="1">
                            <button key="0|11.1nrjv1l" className="capy-btn" type="button" aria-pressed="false" onClick={v.useDesktop} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k25, 1)}{""}</Fragment>
                            </button>
                            <button key="1|11.1nrkmru" className="capy-btn" type="button" aria-pressed="true" onClick={v.useMobile} style={{ minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k26, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                      </div>
                      {"\n          "}
                    </div>
                    {"\n          "}
                    <div key="5" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52" }}>
                      {"\n            "}
                      <span key="1|11.1nrlei3" style={{ fontSize: "24px" }}>
                        <Fragment key="0">{""}{$text(v.T?.k27, 1)}{""}</Fragment>
                      </span>
                      {"\n            "}
                      <div key="3" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {v.musicOn ? (
                          <Fragment key="0">
                            <button key="0|11.1nrm68c" className="capy-btn" type="button" aria-pressed="true" onClick={v.toggleMusic} style={{ minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k28, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {v.musicOnNot ? (
                          <Fragment key="1">
                            <button key="0|11.1nrmxyl" className="capy-btn" type="button" aria-pressed="false" onClick={v.toggleMusic} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k29, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        <button key="2|11.1ns5fgl" className="capy-btn" type="button" aria-pressed="false" onClick={v.randomTrack} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                          <Fragment key="0">{""}{$text(v.T?.k30, 1)}{""}</Fragment>
                        </button>
                        <button key="3|11.1ns676u" className="capy-btn" type="button" onClick={v.openTracks} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                          <Fragment key="0">{""}{$text(v.T?.k31, 1)}{""}</Fragment>
                        </button>
                      </div>
                      {"\n          "}
                    </div>
                    {"\n          "}
                    <p key="7|15.12sv6un" style={{ margin: "0", fontSize: "21px", color: "#6b4f8a" }}>
                      <Fragment key="0">{""}{$text(v.trackText, 1)}{""}</Fragment>
                    </p>
                    {"\n          "}
                    <div key="9" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", padding: "8px 12px", background: "#f6efff", border: "3px solid #3b2a52" }}>
                      {"\n            "}
                      <span key="1|11.1ns6yx3" style={{ fontSize: "24px" }}>
                        <Fragment key="0">{""}{$text(v.T?.k32, 1)}{""}</Fragment>
                      </span>
                      {"\n            "}
                      <div key="3" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {v.sfxOn ? (
                          <Fragment key="0">
                            <button key="0|11.1nrm68c" className="capy-btn" type="button" aria-pressed="true" onClick={v.toggleSfx} style={{ minHeight: "44px", padding: "2px 14px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k28, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {v.sfxOnNot ? (
                          <Fragment key="1">
                            <button key="0|11.1nrmxyl" className="capy-btn" type="button" aria-pressed="false" onClick={v.toggleSfx} style={{ minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px", whiteSpace: "nowrap" }}>
                              <Fragment key="0">{""}{$text(v.T?.k29, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                      </div>
                      {"\n          "}
                    </div>
                    {"\n          "}
                  </Fragment>
                ) : null}
                {"\n          "}
                <div key="7" style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                  {"\n            "}
                  <button key="1|11.1nqvzfu" className="capy-btn" type="button" onClick={v.closeShop} style={{ minHeight: "48px", padding: "4px 28px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k17, 1)}{""}</Fragment>
                  </button>
                  {"\n            "}
                  <button key="3|11.1ns7qnc" className="capy-btn" type="button" onClick={v.goHome} style={{ minHeight: "48px", padding: "4px 24px", background: "#e8deff", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k33, 1)}{""}</Fragment>
                  </button>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.isWin ? (
          <Fragment key="13">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.28)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "480px", boxSizing: "border-box", padding: "28px 32px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #5cbf74", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center", textAlign: "center" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  {v.hasSpr ? (
                    <Fragment key="0">
                      <img key="0" src={v.spr?.capy0} alt="" width="48" height="32" style={{ width: "48px", height: "32px", imageRendering: "crisp-edges" }} ref={$css("width: 48px; height: 32px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  <h2 key="1|11.1ns8idl" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", lineHeight: "1.1", color: "#3b2a52" }}>
                    <Fragment key="0">{""}{$text(v.T?.k34, 1)}{""}</Fragment>
                  </h2>
                  {v.hasSpr ? (
                    <Fragment key="2">
                      <img key="0" src={v.spr?.heart} alt="" width="21" height="18" style={{ width: "21px", height: "18px", imageRendering: "crisp-edges" }} ref={$css("width: 21px; height: 18px; image-rendering: pixelated; image-rendering: crisp-edges; ")} />
                    </Fragment>
                  ) : null}
                </div>
                {"\n          "}
                <p key="3|11.1ns9a3u" style={{ margin: "0", fontSize: "26px", lineHeight: "1.15" }}>
                  <Fragment key="0">{""}{$text(v.T?.k35, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <p key="5|11.1nsa1u3" style={{ margin: "0", fontSize: "22px", lineHeight: "1.15", color: "#6b4f8a" }}>
                  <Fragment key="0">{""}{$text(v.T?.k36, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                {v.tokOn ? (
                  <Fragment key="7">
                    <p key="0|17.vrj6zs" style={{ margin: "0", fontSize: "22px", lineHeight: "1.15", color: "#e0668e" }}>
                      <Fragment key="0">{""}{$text(v.bdayWinText, 1)}{""}</Fragment>
                    </p>
                  </Fragment>
                ) : null}
                {"\n          "}
                <p key="9|11.1nsatkc" style={{ margin: "0", fontSize: "23px", lineHeight: "1.15", color: "#6b4f8a" }}>
                  <Fragment key="0">{""}{$text(v.T?.k37, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <button key="11|11.1nsblal" className="capy-btn" type="button" onClick={v.nextLevel} style={{ marginTop: "6px", minHeight: "52px", padding: "6px 28px", background: "#a6e8b0", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                  <Fragment key="0">{""}{$text(v.T?.k38, 1)}{""}</Fragment>
                </button>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.isEnd ? (
          <Fragment key="15">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.28)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "500px", boxSizing: "border-box", padding: "28px 32px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #ffd36e", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center", textAlign: "center" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  {v.hasSpr ? (
                    <Fragment key="0">
                      <img key="0" src={v.spr?.capy0} alt="" width="48" height="32" style={{ width: "48px", height: "32px", imageRendering: "crisp-edges" }} ref={$css("width: 48px; height: 32px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  <h2 key="1|11.1nscd0u" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", lineHeight: "1.1", color: "#3b2a52" }}>
                    <Fragment key="0">{""}{$text(v.T?.k39, 1)}{""}</Fragment>
                  </h2>
                  {v.hasSpr ? (
                    <Fragment key="2">
                      <img key="0" src={v.spr?.pStar2} alt="" width="22" height="22" style={{ width: "22px", height: "22px", imageRendering: "crisp-edges" }} ref={$css("width: 22px; height: 22px; image-rendering: pixelated; image-rendering: crisp-edges; ")} />
                    </Fragment>
                  ) : null}
                </div>
                {"\n          "}
                <p key="3|11.1nsuuiu" style={{ margin: "0", fontSize: "23px", lineHeight: "1.15", textWrap: "pretty" }}>
                  <Fragment key="0">{""}{$text(v.T?.k40, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <p key="5|11.1nsvm93" style={{ margin: "0", fontSize: "28px", lineHeight: "1.15" }}>
                  <Fragment key="0">{""}{$text(v.T?.k41, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <button key="7|11.1nswdzc" className="capy-btn" type="button" onClick={v.toTitle} style={{ marginTop: "6px", minHeight: "52px", padding: "6px 28px", background: "#ffd36e", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                  <Fragment key="0">{""}{$text(v.T?.k42, 1)}{""}</Fragment>
                </button>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.isOver ? (
          <Fragment key="17">
            {"\n      "}
            <div key="1" className="capy-overlay" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(59, 42, 82, 0.36)" }}>
              {"\n        "}
              <div key="1" className="capy-panel" style={{ width: "460px", boxSizing: "border-box", padding: "28px 32px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #ff7aa2", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center", textAlign: "center" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  {v.hasSpr ? (
                    <Fragment key="0">
                      <img key="0" src={v.spr?.capyB} alt="" width="48" height="32" style={{ width: "48px", height: "32px", imageRendering: "crisp-edges" }} ref={$css("width: 48px; height: 32px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  <h2 key="1|11.1nsx5pl" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", lineHeight: "1.1", color: "#3b2a52" }}>
                    <Fragment key="0">{""}{$text(v.T?.k43, 1)}{""}</Fragment>
                  </h2>
                </div>
                {"\n          "}
                <p key="3|11.1nsxxfu" style={{ margin: "0", fontSize: "24px", lineHeight: "1.15" }}>
                  <Fragment key="0">{""}{$text(v.T?.k44, 1)}{""}</Fragment>
                </p>
                {"\n          "}
                <div key="5" style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
                  {"\n            "}
                  <button key="1|11.1nsyp63" className="capy-btn" type="button" onClick={v.retry} style={{ minHeight: "52px", padding: "6px 22px", background: "#c9b6ff", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k45, 1)}{""}</Fragment>
                  </button>
                  {"\n            "}
                  <button key="3|11.1ns7qnc" className="capy-btn" type="button" onClick={v.goHome} style={{ minHeight: "52px", padding: "6px 22px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k33, 1)}{""}</Fragment>
                  </button>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.showTouch ? (
          <Fragment key="19">
            {"\n      "}
            <button key="1" className="capy-btn" type="button" aria-label={v.T?.k84} onClick={v.enterLevel} style={{ position: "absolute", left: "14px", top: "64px", display: "flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "2px 14px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
              {"\n        "}
              <svg key="1" width="22" height="22" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M2 0h4v1h-4zM1 1h1v1h-1zM6 1h1v1h-1zM0 2h1v4h-1zM7 3h1v3h-1zM1 6h1v1h-1zM6 6h1v1h-1zM2 7h4v1h-4z" fill="#3b2a52" />
                <path key="1" d="M5 2h3v1h-3zM7 1h1v1h-1z" fill="#3b2a52" />
              </svg>
              {"\n        "}
              <span key="3|5.3w07l4">
                Reset
              </span>
              {"\n      "}
            </button>
            {"\n      "}
            <div key="3" aria-hidden="true" ref={v.setStick} onPointerDown={v.stickDown} onPointerMove={v.stickMove} onPointerUp={v.stickUp} onPointerCancel={v.stickUp} style={{ position: "absolute", left: "max(24px, env(safe-area-inset-left))", bottom: "24px", width: "150px", height: "150px", borderRadius: "50%", background: "rgba(255, 248, 236, 0.22)", border: "4px solid rgba(255, 255, 255, 0.75)", boxShadow: "0 0 0 4px rgba(59, 42, 82, 0.35)", touchAction: "none" }}>
              {"\n        "}
              <div key="1" ref={v.setKnob} style={{ position: "absolute", left: "50%", top: "50%", width: "66px", height: "66px", margin: "-33px 0 0 -33px", borderRadius: "50%", background: "rgba(255, 248, 236, 0.92)", border: "4px solid #3b2a52", pointerEvents: "none" }} />
              {"\n      "}
            </div>
            {"\n      "}
            <button key="5" className="capy-btn capy-ctl" type="button" aria-label={v.T?.k46} onPointerDown={v.jumpDown} onPointerUp={v.jumpUp} onPointerLeave={v.jumpUp} onPointerCancel={v.jumpUp} style={{ position: "absolute", right: "max(28px, env(safe-area-inset-right))", bottom: "32px", width: "116px", height: "116px", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", padding: "0", background: "rgba(255, 155, 184, 0.92)", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "0 0 0 4px rgba(255, 255, 255, 0.6)", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", touchAction: "none" }}>
              {"\n        "}
              <svg key="1" width="30" height="30" viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">
                <path key="0" d="M2 0h2v1h-2zM1 1h4v1h-4zM0 2h6v1h-6zM2 3h2v3h-2z" fill="#3b2a52" />
              </svg>
              {"\n        "}
              <span key="3|11.1nszgwc">
                <Fragment key="0">{""}{$text(v.T?.k46, 1)}{""}</Fragment>
              </span>
              {"\n      "}
            </button>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n\n    "}
        {v.showCorner ? (
          <Fragment key="21">
            {"\n      "}
            <div key="1" className="capy-corner" style={{ position: "absolute", right: "14px", bottom: "14px", display: "flex", alignItems: "center", gap: "10px" }}>
              {"\n        "}
              {v.hasBag ? (
                <Fragment key="1">
                  {"\n          "}
                  <Fragment key="1">
                    {$list(v.bagBtns).map((bg, $index) => (
                      <Fragment key={$index}>
                        {"\n            "}
                        <button key="1" className="capy-btn" type="button" aria-label={bg?.aria} title={bg?.aria} onClick={bg?.use} style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "2px 10px", background: "#ffc4dd", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                          {"\n              "}
                          {v.hasSpr ? (
                            <Fragment key="1">
                              <img key="0" src={bg?.icon} alt="" style={{ height: "26px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 26px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          <span key="3|14.fmu7sl">
                            <Fragment key="0">{""}{$text(bg?.count, 1)}{""}</Fragment>
                          </span>
                          {"\n            "}
                        </button>
                        {"\n          "}
                      </Fragment>
                    ))}
                  </Fragment>
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n        "}
              {v.musicOn ? (
                <Fragment key="3">
                  {"\n          "}
                  <button key="1" className="capy-btn" type="button" aria-label={v.T?.k85} onClick={v.toggleMusic} style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52" }}>
                    <svg key="0" width="24" height="24" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                      <path key="0" d="M0 3h2v2h-2zM2 2h1v4h-1zM3 1h1v6h-1z" fill="#3b2a52" />
                      <path key="1" d="M5 3h1v2h-1zM6 1h1v1h-1zM7 2h1v4h-1zM6 6h1v1h-1z" fill="#ff7aa2" />
                    </svg>
                  </button>
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n        "}
              {v.musicOff ? (
                <Fragment key="5">
                  {"\n          "}
                  <button key="1" className="capy-btn" type="button" aria-label={v.T?.k86} onClick={v.toggleMusic} style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52" }}>
                    <svg key="0" width="24" height="24" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                      <path key="0" d="M0 3h2v2h-2zM2 2h1v4h-1zM3 1h1v6h-1z" fill="#3b2a52" />
                      <path key="1" d="M5 2h1v1h-1zM7 2h1v1h-1zM6 3h1v2h-1zM5 5h1v1h-1zM7 5h1v1h-1z" fill="#9b84e8" />
                    </svg>
                  </button>
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n        "}
              <button key="7" className="capy-btn" type="button" aria-label={v.T?.k18} onClick={v.openSettings} style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52" }}>
                <svg key="0" width="24" height="24" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                  <path key="0" d="M3 0h2v1h-2zM0 3h1v2h-1zM7 3h1v2h-1zM3 7h2v1h-2zM1 1h1v1h-1zM6 1h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM2 1h4v1h-4zM1 2h6v4h-6zM2 6h4v1h-4z" fill="#3b2a52" />
                  <path key="1" d="M3 3h2v2h-2z" fill="#fff8ec" />
                </svg>
              </button>
              {"\n        "}
              <button key="9" className="capy-btn" type="button" aria-label={v.T?.k87} onClick={v.openShop} style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "4px 14px", background: "#ffe27a", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                {"\n          "}
                <svg key="1" width="20" height="20" viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">
                  <path key="0" d="M2 0h1v1h-1z" fill="#3b2a52" />
                  <path key="1" d="M3 0h2v1h-2z" fill="#5cbf74" />
                  <path key="2" d="M1 1h4v1h-4zM0 2h6v3h-6zM1 5h4v1h-4z" fill="#ffad42" />
                  <path key="3" d="M1 2h1v1h-1z" fill="#fff6c2" />
                </svg>
                {"\n          "}
                <span key="3|11.1nt08ml">
                  <Fragment key="0">{""}{$text(v.T?.k47, 1)}{""}</Fragment>
                </span>
                {"\n        "}
              </button>
              {"\n      "}
            </div>
            {"\n    "}
          </Fragment>
        ) : null}
        {"\n  "}
      </div>
      {"\n\n  "}
      <div key="7" className="capy-desk" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", paddingTop: "4px" }}>
        {"\n    "}
        <div key="1|228.hr69y5" style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", fontSize: "22px", lineHeight: "1.1", color: "#3b2a52" }}>
          {"\n      "}
          <span key="1|35.19jlqs2">
            <b key="0|3.3cphrb" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              ← →
            </b>
            {" / "}
            <b key="2|3.376a4q" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              A D
            </b>
            <Fragment key="3">{" "}{$text(v.T?.k48, 1)}{""}</Fragment>
          </span>
          {"\n      "}
          <span key="3|35.1gidw15">
            <b key="0|5.3wxohd" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              Space
            </b>
            {" / "}
            <b key="2|1.3zna" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              ↑
            </b>
            <Fragment key="3">{" "}{$text(v.T?.k49, 1)}{""}</Fragment>
          </span>
          {"\n      "}
          <span key="5|53.m8ha8">
            <Fragment key="0">{""}{$text(v.T?.k50, 1)}{" "}</Fragment>
            <b key="1|1.3zna" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              ↑
            </b>
            <Fragment key="2">{" "}{$text(v.T?.k51, 1)}{" "}</Fragment>
            <b key="3|1.3znc" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              ↓
            </b>
            <Fragment key="4">{" "}{$text(v.T?.k52, 1)}{""}</Fragment>
          </span>
          {"\n      "}
          <span key="7|20.1cfbqeb">
            <b key="0|1.3t2v" style={{ fontWeight: "400", padding: "0 6px", background: "#e8deff", border: "2px solid #3b2a52" }}>
              R
            </b>
            <Fragment key="1">{" "}{$text(v.T?.k53, 1)}{""}</Fragment>
          </span>
          {"\n    "}
        </div>
        {"\n    "}
        <div key="3" style={{ display: "flex", gap: "12px" }}>
          {"\n      "}
          <button key="1" className="capy-btn capy-ctl" type="button" aria-label={v.T?.k88} onPointerDown={v.leftDown} onPointerUp={v.leftUp} onPointerLeave={v.leftUp} onPointerCancel={v.leftUp} style={{ width: "64px", height: "56px", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff8ec", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #c9b6ff", padding: "0" }}>
            {"\n        "}
            <svg key="1" width="24" height="24" viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M2 0h1v1h-1zM1 1h2v1h-2zM0 2h6v2h-6zM1 4h2v1h-2zM2 5h1v1h-1z" fill="#3b2a52" />
            </svg>
            {"\n      "}
          </button>
          {"\n      "}
          <button key="3" className="capy-btn capy-ctl" type="button" aria-label={v.T?.k89} onPointerDown={v.rightDown} onPointerUp={v.rightUp} onPointerLeave={v.rightUp} onPointerCancel={v.rightUp} style={{ width: "64px", height: "56px", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff8ec", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #c9b6ff", padding: "0" }}>
            {"\n        "}
            <svg key="1" width="24" height="24" viewBox="0 0 6 6" shape-rendering="crispEdges" aria-hidden="true">
              <path key="0" d="M3 0h1v1h-1zM3 1h2v1h-2zM0 2h6v2h-6zM3 4h2v1h-2zM3 5h1v1h-1z" fill="#3b2a52" />
            </svg>
            {"\n      "}
          </button>
          {"\n      "}
          <button key="5|11.1nszgwc" className="capy-btn capy-ctl" type="button" aria-label={v.T?.k46} onPointerDown={v.jumpDown} onPointerUp={v.jumpUp} onPointerLeave={v.jumpUp} onPointerCancel={v.jumpUp} style={{ minWidth: "96px", height: "56px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #c9b6ff", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
            <Fragment key="0">{""}{$text(v.T?.k46, 1)}{""}</Fragment>
          </button>
          {"\n    "}
        </div>
        {"\n  "}
      </div>
      {"\n\n  "}
      {v.isMenu ? (
        <Fragment key="9">
          {"\n    "}
          <div key="1" className={`menu-root ${v.themeCls ?? ""}`} style={{ position: "fixed", inset: "0", zIndex: "20", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", padding: "24px 16px", boxSizing: "border-box", overflow: "auto", background: "#fdf3ff", color: "#3b2a52", fontFamily: "'VT323', ui-monospace, monospace" }}>
            {"\n      "}
            {v.hasSpr ? (
              <Fragment key="1">
                <div key="0" aria-hidden="true" style={{ position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" }}>
                  {"\n        "}
                  <div key="1" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "52px", background: "#f7cfe0", borderTop: "10px solid #a6e8b0" }} />
                  {"\n        "}
                  <img key="3" className="capy-float" onClick={v.tapSky} src={v.spr?.qbox} alt="" style={{ position: "absolute", left: "6%", top: "8%", width: "48px", height: "48px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 6%; top: 8%; width: 48px; height: 48px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="5" className="capy-float" onClick={v.tapSky} src={v.spr?.yuzu} alt="" style={{ position: "absolute", left: "14%", top: "22%", width: "30px", height: "30px", animationDelay: ".6s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 14%; top: 22%; width: 30px; height: 30px; animation-delay: .6s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="7" className="capy-float" onClick={v.tapSky} src={v.spr?.pStar} alt="" style={{ position: "absolute", right: "8%", top: "10%", width: "44px", height: "44px", animationDelay: ".3s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 8%; top: 10%; width: 44px; height: 44px; animation-delay: .3s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="9" className="capy-float" onClick={v.tapSky} src={v.spr?.yuzu} alt="" style={{ position: "absolute", right: "16%", top: "26%", width: "30px", height: "30px", animationDelay: "1.1s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 16%; top: 26%; width: 30px; height: 30px; animation-delay: 1.1s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="11" src={v.homeMush} alt="" style={{ position: "absolute", left: "4%", bottom: "52px", width: "80px", height: "80px", objectFit: "contain", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 4%; bottom: 52px; width: 80px; height: 80px; object-fit: contain; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="13" src={v.spr?.flower} alt="" style={{ position: "absolute", left: "13%", bottom: "52px", width: "20px", height: "28px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 13%; bottom: 52px; width: 20px; height: 28px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="15" src={v.spr?.flower2} alt="" style={{ position: "absolute", left: "30%", bottom: "52px", width: "20px", height: "28px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 30%; bottom: 52px; width: 20px; height: 28px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="17" src={v.homeShroom} alt="" style={{ position: "absolute", right: "22%", bottom: "52px", width: "35px", height: "35px", objectFit: "contain", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 22%; bottom: 52px; width: 35px; height: 35px; object-fit: contain; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="19" src={v.homeMush} alt="" style={{ position: "absolute", right: "5%", bottom: "52px", width: "64px", height: "64px", objectFit: "contain", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 5%; bottom: 52px; width: 64px; height: 64px; object-fit: contain; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  <img key="21" src={v.spr?.flower} alt="" style={{ position: "absolute", right: "14%", bottom: "52px", width: "20px", height: "28px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 14%; bottom: 52px; width: 20px; height: 28px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                  {"\n        "}
                  {v.evNight ? (
                    <Fragment key="23">
                      <span key="0" className="sky-stars" />
                      <span key="1" className="sky-stars s2" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evTT ? (
                    <Fragment key="25">
                      <span key="0" className="tt-moon">
                        <img key="0" src={v.spr?.moonTree} alt="" />
                      </span>
                      <img key="1" className="tt-lan l0" src={v.spr?.skyLantern} alt="" />
                      <img key="2" className="tt-lan l1" src={v.spr?.skyLantern} alt="" />
                      <img key="3" className="tt-lan l2" src={v.spr?.skyLantern} alt="" />
                      <img key="4" className="tt-lan l3" src={v.spr?.skyLantern} alt="" />
                      <img key="5" className="tt-lan l4" src={v.spr?.skyLantern} alt="" />
                      <img key="6" className="tt-lan l5" src={v.spr?.skyLantern} alt="" />
                      <img key="7" className="tt-lan l6" src={v.spr?.skyLantern} alt="" />
                      <img key="8" className="tt-lan l7" src={v.spr?.skyLantern} alt="" />
                      <img key="9" className="tt-lan l8" src={v.spr?.skyLantern} alt="" />
                      <img key="10" className="tt-lan l9" src={v.spr?.skyLantern} alt="" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evHal ? (
                    <Fragment key="27">
                      <span key="0" className="hal-moon" />
                      <img key="1" className="fly-x hal-witch" src={v.spr?.witch} alt="" />
                      <img key="2" className="hal-ghost g1" src={v.spr?.ghost} alt="" />
                      <img key="3" className="hal-ghost g2" src={v.spr?.ghost} alt="" />
                      <img key="4" className="hal-ghost g3" src={v.spr?.ghost} alt="" />
                      <img key="5" className="hal-ghost g4" src={v.spr?.ghost} alt="" />
                      <span key="6" className="wisp w1" />
                      <span key="7" className="wisp w2" />
                      <span key="8" className="wisp w3" />
                      <span key="9" className="wisp w4" />
                      <span key="10" className="wisp w5" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evXmas ? (
                    <Fragment key="29">
                      <span key="0" className="x-moon" />
                      <img key="1" className="fly-x x-sleigh" src={v.spr?.sleigh} alt="" />
                      <span key="2" className="fall snow" />
                      <span key="3" className="x-lights" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evChoco ? (
                    <Fragment key="31">
                      <span key="0|98.1321wyp" className="choco-top" aria-hidden="true">
                        <i key="0" />
                        <i key="1" />
                        <i key="2" />
                        <i key="3" />
                        <i key="4" />
                        <i key="5" />
                        <i key="6" />
                        <i key="7" />
                        <i key="8" />
                        <i key="9" />
                        <i key="10" />
                        <b key="11" />
                        <b key="12" />
                        <b key="13" />
                      </span>
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evSleep ? (
                    <Fragment key="33">
                      <span key="0|1.3t33" className="zz-float" aria-hidden="true" style={{ left: "22%", top: "30%", fontSize: "28px" }}>
                        Z
                      </span>
                      <span key="1|1.3t3z" className="zz-float b" aria-hidden="true" style={{ left: "70%", top: "26%", fontSize: "22px" }}>
                        z
                      </span>
                      <span key="2|1.3t3z" className="zz-float c" aria-hidden="true" style={{ left: "46%", top: "18%", fontSize: "18px" }}>
                        z
                      </span>
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evPatin ? (
                    <Fragment key="35">
                      <img key="0" className="fly-x pt-skate" src={v.spr?.evSkateIcon} alt="" />
                      <img key="1" className="fly-x pt-skate s2" src={v.spr?.evSkateIcon} alt="" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.evBday ? (
                    <Fragment key="37">
                      <span key="0" className="fall conf" />
                      <img key="1" className="bd-bal b0" src={v.spr?.evBalloon} alt="" />
                      <img key="2" className="bd-bal b1" src={v.spr?.evBalloonB} alt="" />
                      <img key="3" className="bd-bal b2" src={v.spr?.evBalloonY} alt="" />
                      <img key="4" className="bd-bal b3" src={v.spr?.evBalloon} alt="" />
                      <img key="5" className="bd-bal b4" src={v.spr?.evBalloonB} alt="" />
                      <img key="6" className="bd-bal b5" src={v.spr?.evBalloonY} alt="" />
                      <img key="7" className="bd-bal b6" src={v.spr?.evBalloon} alt="" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.showFw ? (
                    <Fragment key="39">
                      <span key="0" className="fw fw1" />
                      <span key="1" className="fw fw2" />
                      <span key="2" className="fw fw3" />
                      <span key="3" className="fw fw4" />
                      <span key="4" className="fw fw5" />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.hasEvent ? (
                    <Fragment key="41">
                      <img key="0" className="capy-float" onClick={v.tapSky} src={v.evIcon0} alt="" style={{ position: "absolute", left: "24%", top: "12%", width: "auto", height: "46px", animationDelay: "0.2s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 24%; top: 12%; width: auto; height: 46px; animation-delay: 0.2s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <img key="1" className="capy-float" onClick={v.tapSky} src={v.evIcon1} alt="" style={{ position: "absolute", right: "26%", top: "16%", width: "auto", height: "40px", animationDelay: "0.9s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 26%; top: 16%; width: auto; height: 40px; animation-delay: 0.9s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <img key="2" className="capy-float" onClick={v.tapSky} src={v.evIcon2} alt="" style={{ position: "absolute", left: "9%", top: "46%", width: "auto", height: "36px", animationDelay: "1.4s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 9%; top: 46%; width: auto; height: 36px; animation-delay: 1.4s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <img key="3" className="capy-float" onClick={v.tapSky} src={v.evIcon3} alt="" style={{ position: "absolute", right: "9%", top: "50%", width: "auto", height: "44px", animationDelay: "0.5s", imageRendering: "crisp-edges" }} ref={$css("position: absolute; right: 9%; top: 50%; width: auto; height: 44px; animation-delay: 0.5s; image-rendering: pixelated; image-rendering: crisp-edges")} />
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  <div key="43" className="capy-walk" onClick={v.tapCapy} style={{ pointerEvents: "auto", cursor: "pointer" }}>
                    <span key="0" className="capy-bob" style={{ display: "block" }}>
                      <span key="0" style={{ position: "relative", display: "block", width: "96px", height: "64px" }}>
                        {v.hmHasAura ? (
                          <Fragment key="0">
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
                        <img key="1" src={v.spr?.capy1} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                        {v.hmHasFeet ? (
                          <Fragment key="2">
                            <img key="0" src={v.hmFeet1} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                        {v.hmHasBody ? (
                          <Fragment key="3">
                            <img key="0" src={v.hmBody} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                        {v.hmHasBag ? (
                          <Fragment key="4">
                            <img key="0" src={v.hmBag} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                        {v.hmHasFace ? (
                          <Fragment key="5">
                            <img key="0" src={v.hmFace} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                        {v.hmHasHead ? (
                          <Fragment key="6">
                            <img key="0" className={`pv-hat ${v.hmHeadCls ?? ""}`} src={v.hmHead} alt="" style={{ position: "absolute", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                      </span>
                    </span>
                  </div>
                  {"\n      "}
                </div>
              </Fragment>
            ) : null}
            {"\n      "}
            {v.homeChrome ? (
              <Fragment key="3">
                {"\n        "}
                <button key="1" className="capy-btn" type="button" aria-label={v.xuLabel} onClick={v.openXu} style={{ position: "absolute", top: "16px", left: "16px", zIndex: "3", display: "flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "4px 14px", background: "#fff3c4", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #d9a12b", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                  <svg key="0" width="26" height="26" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                    <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                    <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                    <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                    <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                  </svg>
                  <span key="1|13.7uwb8i">
                    <Fragment key="0">{""}{$text(v.xuLabel, 1)}{""}</Fragment>
                  </span>
                </button>
                {"\n        "}
                {v.tokOn ? (
                  <Fragment key="3">
                    <div key="0" style={{ position: "absolute", top: "76px", left: "16px", zIndex: "3", display: "flex", alignItems: "center", gap: "8px", padding: "4px 14px", background: "#ffc4dd", border: "3px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #e0668e", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                      {"\n          "}
                      {v.hasSpr ? (
                        <Fragment key="1">
                          <img key="0" src={v.candleIcon} alt="" style={{ height: "28px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 28px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                        </Fragment>
                      ) : null}
                      {"\n          "}
                      <span key="3|18.5jok33">
                        <Fragment key="0">{""}{$text(v.candlesLabel, 1)}{""}</Fragment>
                      </span>
                      {"\n        "}
                    </div>
                  </Fragment>
                ) : null}
                {"\n        "}
                <button key="5" type="button" aria-label={v.T?.k18} title={v.T?.k18} className="capy-btn home-gear" onClick={v.openHomeSet} style={{ position: "absolute", top: "80px", right: "16px", zIndex: "3", width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #c9b6ff" }}>
                  <svg key="0" width="26" height="26" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                    <path key="0" d="M3 0h2v1h-2zM0 3h1v2h-1zM7 3h1v2h-1zM3 7h2v1h-2zM1 1h1v1h-1zM6 1h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM2 1h4v1h-4zM1 2h6v4h-6zM2 6h4v1h-4z" fill="#3b2a52" />
                    <path key="1" d="M3 3h2v2h-2z" fill="#fff8ec" />
                  </svg>
                </button>
                {"\n        "}
                <div key="7" role="group" aria-label="Ngôn ngữ / Language" style={{ position: "absolute", top: "16px", right: "16px", zIndex: "3", display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", background: "#fff8ec", border: "3px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #c9b6ff" }}>
                  {"\n          "}
                  <svg key="1" width="26" height="26" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
                    <path key="0" d="M3 0h3v1h-3zM1 1h7v1h-7zM0 3h9v3h-9zM1 2h7v1h-7zM1 6h7v1h-7zM1 7h7v1h-7zM3 8h3v1h-3z" fill="#3b2a52" />
                    <path key="1" d="M3 1h3v1h-3zM2 2h5v1h-5zM1 3h7v3h-7zM2 6h5v1h-5zM3 7h3v1h-3z" fill="#8fd0ff" />
                    <path key="2" d="M2 3h2v2h-2zM5 5h2v1h-2zM5 2h1v1h-1z" fill="#a6e8b0" />
                  </svg>
                  {"\n          "}
                  {v.isVi ? (
                    <Fragment key="3">
                      <button key="0|2.3hns4" className="capy-btn" type="button" lang="vi" aria-pressed="true" onClick={v.useVi} title="Tiếng Việt" style={{ minHeight: "40px", minWidth: "52px", padding: "0 10px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                        VI
                      </button>
                      <button key="1|2.3hnco" className="capy-btn" type="button" lang="en" aria-pressed="false" onClick={v.useEn} title="English" style={{ minHeight: "40px", minWidth: "52px", padding: "0 10px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                        EN
                      </button>
                    </Fragment>
                  ) : null}
                  {v.isEn ? (
                    <Fragment key="4">
                      <button key="0|2.3hns4" className="capy-btn" type="button" lang="vi" aria-pressed="false" onClick={v.useVi} title="Tiếng Việt" style={{ minHeight: "40px", minWidth: "52px", padding: "0 10px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                        VI
                      </button>
                      <button key="1|2.3hnco" className="capy-btn" type="button" lang="en" aria-pressed="true" onClick={v.useEn} title="English" style={{ minHeight: "40px", minWidth: "52px", padding: "0 10px", background: "#ff9bb8", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", whiteSpace: "nowrap" }}>
                        EN
                      </button>
                    </Fragment>
                  ) : null}
                  {"\n        "}
                </div>
                {"\n      "}
              </Fragment>
            ) : null}
            {"\n      "}
            <div key="5" style={{ position: "relative", zIndex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", width: "100%" }}>
              {"\n      "}
              {Login(v, host)}
              {"\n      "}
              {v.isLang ? (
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
              ) : null}
              {"\n      "}
              {v.isHome ? (
                <Fragment key="5">
                  {"\n        "}
                  <h1 key="1" aria-label={v.T?.k0} style={{ margin: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                    {"\n          "}
                    <span key="1|112.16kkhk0" style={{ display: "flex", gap: "6px" }}>
                      <span key="0|1.3t2g" className="bb-tile" style={{ background: "#ff9bb8", rotate: "-4deg", animationDelay: "0.00s" }}>
                        C
                      </span>
                      <span key="1|1.3t2e" className="bb-tile" style={{ background: "#ffd36e", rotate: "3deg", animationDelay: "0.15s" }}>
                        A
                      </span>
                      <span key="2|1.3t2t" className="bb-tile" style={{ background: "#a6e8b0", rotate: "-4deg", animationDelay: "0.30s" }}>
                        P
                      </span>
                      <span key="3|1.3t32" className="bb-tile" style={{ background: "#8fd0ff", rotate: "3deg", animationDelay: "0.45s" }}>
                        Y
                      </span>
                      <span key="4|1.3t2f" className="bb-tile" style={{ background: "#c9b6ff", rotate: "-4deg", animationDelay: "0.60s" }}>
                        B
                      </span>
                      <span key="5|1.3t2e" className="bb-tile" style={{ background: "#ff9bb8", rotate: "3deg", animationDelay: "0.75s" }}>
                        A
                      </span>
                      <span key="6|1.3t2v" className="bb-tile" style={{ background: "#ffd36e", rotate: "-4deg", animationDelay: "0.90s" }}>
                        R
                      </span>
                      <span key="7|1.3t2e" className="bb-tile" style={{ background: "#a6e8b0", rotate: "3deg", animationDelay: "1.05s" }}>
                        A
                      </span>
                    </span>
                    {"\n          "}
                    {v.isVi ? (
                      <Fragment key="3">
                        <span key="0|69.nom9gp" style={{ display: "flex", gap: "6px" }}>
                          <span key="0|1.3t2h" className="bb-tile" style={{ background: "#8fd0ff", rotate: "-4deg", animationDelay: "0.45s" }}>
                            D
                          </span>
                          <span key="1|1.3t2y" className="bb-tile" style={{ background: "#c9b6ff", rotate: "3deg", animationDelay: "0.60s" }}>
                            U
                          </span>
                          <span key="2" style={{ width: "18px" }} />
                          <span key="3|1.3t2o" className="bb-tile" style={{ background: "#ffd36e", rotate: "3deg", animationDelay: "0.90s" }}>
                            K
                          </span>
                          <span key="4|1.3t6q" className="bb-tile" style={{ background: "#a6e8b0", rotate: "-4deg", animationDelay: "1.05s" }}>
                            Ý
                          </span>
                        </span>
                      </Fragment>
                    ) : null}
                    {v.isEn ? (
                      <Fragment key="4">
                        <span key="0|70.1u5uhlm" style={{ display: "flex", gap: "6px" }}>
                          <span key="0|1.3t2u" className="bb-tile" style={{ background: "#8fd0ff", rotate: "-4deg", animationDelay: "0.45s" }}>
                            Q
                          </span>
                          <span key="1|1.3t2y" className="bb-tile" style={{ background: "#c9b6ff", rotate: "3deg", animationDelay: "0.60s" }}>
                            U
                          </span>
                          <span key="2|1.3t2i" className="bb-tile" style={{ background: "#ff9bb8", rotate: "-4deg", animationDelay: "0.75s" }}>
                            E
                          </span>
                          <span key="3|1.3t2w" className="bb-tile" style={{ background: "#ffd36e", rotate: "3deg", animationDelay: "0.90s" }}>
                            S
                          </span>
                          <span key="4|1.3t2x" className="bb-tile" style={{ background: "#a6e8b0", rotate: "-4deg", animationDelay: "1.05s" }}>
                            T
                          </span>
                        </span>
                      </Fragment>
                    ) : null}
                    {"\n        "}
                  </h1>
                  {"\n        "}
                  <p key="3|11.1ntnci3" className="home-sub" style={{ margin: "8px 0 4px", fontSize: "26px", textAlign: "center", color: "#4b3a63" }}>
                    <Fragment key="0">{""}{$text(v.T?.k54, 1)}{""}</Fragment>
                  </p>
                  {"\n        "}
                  {v.hasEvent ? (
                    <Fragment key="5">
                      {"\n          "}
                      <div key="1" className={`ev-chip ev-${v.evKey ?? ""}`} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 18px", border: "4px solid #3b2a52", borderRadius: "16px", boxShadow: "0 6px 0 #3b2a52", maxWidth: "100%", boxSizing: "border-box" }}>
                        {"\n            "}
                        {v.hasSpr ? (
                          <Fragment key="1">
                            <img key="0" src={v.evIcon0} alt="" style={{ height: "34px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 34px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                        {"\n            "}
                        <span key="3|94.3p64e4" style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                          {"\n              "}
                          <span key="1|13.fn1o6q" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px", lineHeight: "1.1" }}>
                            <Fragment key="0">{""}{$text(v.evTitle, 1)}{""}</Fragment>
                          </span>
                          {"\n              "}
                          <span key="3|12.1uxb9j7" style={{ fontSize: "20px", lineHeight: "1.1" }}>
                            <Fragment key="0">{""}{$text(v.evHint, 1)}{""}</Fragment>
                          </span>
                          {"\n            "}
                        </span>
                        {"\n          "}
                      </div>
                      {"\n        "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  <div key="7" style={{ display: "flex", flexDirection: "column", gap: "22px", width: "100%", maxWidth: "500px" }}>
                    {"\n        "}
                    <button key="1" className="capy-btn bb-btn" type="button" onClick={v.openCapy} style={{ width: "100%", minHeight: "104px", display: "flex", alignItems: "center", gap: "16px", padding: "12px 22px", boxSizing: "border-box", background: "#a6e8b0", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "20px", boxShadow: "inset 0 -9px 0 #6fcf88, inset 0 5px 0 rgba(255, 255, 255, 0.55), 0 8px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "left" }}>
                      {"\n          "}
                      <span key="1" style={{ width: "84px", display: "flex", justifyContent: "center", flex: "none" }}>
                        {v.hasSpr ? (
                          <Fragment key="0">
                            <span key="0" style={{ display: "block", zoom: "0.8125" }}>
                              <span key="0" style={{ position: "relative", display: "block", width: "96px", height: "64px" }}>
                                {v.hmHasAura ? (
                                  <Fragment key="0">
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
                                <img key="1" src={v.spr?.capy0} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                {v.hmHasFeet ? (
                                  <Fragment key="2">
                                    <img key="0" src={v.hmFeet0} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                  </Fragment>
                                ) : null}
                                {v.hmHasBody ? (
                                  <Fragment key="3">
                                    <img key="0" src={v.hmBody} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                  </Fragment>
                                ) : null}
                                {v.hmHasBag ? (
                                  <Fragment key="4">
                                    <img key="0" src={v.hmBag} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                  </Fragment>
                                ) : null}
                                {v.hmHasFace ? (
                                  <Fragment key="5">
                                    <img key="0" src={v.hmFace} alt="" style={{ position: "absolute", left: "0", top: "0", width: "96px", height: "64px", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 0; top: 0; width: 96px; height: 64px; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                  </Fragment>
                                ) : null}
                                {v.hmHasHead ? (
                                  <Fragment key="6">
                                    <img key="0" className={`pv-hat ${v.hmHeadCls ?? ""}`} src={v.hmHead} alt="" style={{ position: "absolute", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                  </Fragment>
                                ) : null}
                              </span>
                            </span>
                          </Fragment>
                        ) : null}
                      </span>
                      {"\n          "}
                      <span key="3|85.1472zeo" style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1 1 auto", minWidth: "0" }}>
                        {"\n            "}
                        <span key="1|11.1nto48c" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.05" }}>
                          <Fragment key="0">{""}{$text(v.T?.k55, 1)}{""}</Fragment>
                        </span>
                        {"\n            "}
                        <span key="3|11.1ntovyl" style={{ fontSize: "21px", lineHeight: "1.1", color: "#4b3a63" }}>
                          <Fragment key="0">{""}{$text(v.T?.k56, 1)}{""}</Fragment>
                        </span>
                        {"\n          "}
                      </span>
                      {"\n          "}
                      <svg key="5" width="34" height="34" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h2v1h-2zM1 1h3v1h-3zM1 2h4v1h-4zM1 3h5v1h-5zM1 4h4v1h-4zM1 5h3v1h-3zM1 6h2v1h-2z" fill="#3b2a52" />
                      </svg>
                      {"\n        "}
                    </button>
                    {"\n        "}
                    <button key="3" className="capy-btn bb-btn" type="button" onClick={v.openGames} style={{ width: "100%", minHeight: "104px", display: "flex", alignItems: "center", gap: "16px", padding: "12px 22px", boxSizing: "border-box", background: "#c9b6ff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "20px", boxShadow: "inset 0 -9px 0 #a48ff0, inset 0 5px 0 rgba(255, 255, 255, 0.55), 0 8px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "left" }}>
                      {"\n          "}
                      <span key="1" style={{ width: "84px", display: "flex", justifyContent: "center", flex: "none" }}>
                        <svg key="0" width="68" height="43" viewBox="0 0 16 10" shape-rendering="crispEdges" aria-hidden="true">
                          <path key="0" d="M2 0h12v1h-12zM1 1h14v1h-14zM0 2h16v6h-16zM1 8h5v1h-5zM10 8h5v1h-5zM2 9h3v1h-3zM11 9h3v1h-3z" fill="#3b2a52" />
                          <path key="1" d="M2 1h12v1h-12zM1 2h14v5h-14zM2 7h4v1h-4zM10 7h4v1h-4zM2 8h3v1h-3zM11 8h3v1h-3z" fill="#ffd1e0" />
                          <path key="2" d="M1 6h14v1h-14zM2 7h4v1h-4zM10 7h4v1h-4z" fill="#ff9bb8" />
                          <path key="3" d="M3 3h1v3h-1zM2 4h3v1h-3z" fill="#3b2a52" />
                          <path key="4" d="M7 3h2v1h-2z" fill="#ffffff" />
                          <path key="5" d="M12 3h1v1h-1z" fill="#ffd36e" />
                          <path key="6" d="M13 4h1v1h-1z" fill="#8fd0ff" />
                          <path key="7" d="M11 4h1v1h-1z" fill="#a6e8b0" />
                          <path key="8" d="M12 5h1v1h-1z" fill="#c9b6ff" />
                        </svg>
                      </span>
                      {"\n          "}
                      <span key="3|85.1at3ukk" style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1 1 auto", minWidth: "0" }}>
                        {"\n            "}
                        <span key="1|11.1ntpnou" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.05" }}>
                          <Fragment key="0">{""}{$text(v.T?.k57, 1)}{""}</Fragment>
                        </span>
                        {"\n            "}
                        <span key="3|11.1ntqff3" style={{ fontSize: "21px", lineHeight: "1.1", color: "#4b3a63" }}>
                          <Fragment key="0">{""}{$text(v.T?.k58, 1)}{""}</Fragment>
                        </span>
                        {"\n          "}
                      </span>
                      {"\n          "}
                      <svg key="5" width="34" height="34" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h2v1h-2zM1 1h3v1h-3zM1 2h4v1h-4zM1 3h5v1h-5zM1 4h4v1h-4zM1 5h3v1h-3zM1 6h2v1h-2z" fill="#3b2a52" />
                      </svg>
                      {"\n        "}
                    </button>
                    {"\n        "}
                  </div>
                  {"\n        "}
                  <div key="9" style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
                    {"\n          "}
                    <button key="1" className="capy-btn bb-btn home-mini" type="button" onClick={v.openEvInfo} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "4px 22px", boxSizing: "border-box", background: "#bfe6ff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", boxShadow: "inset 0 -6px 0 #7fbfe8, inset 0 4px 0 rgba(255, 255, 255, 0.55), 0 6px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                      <svg key="0" width="30" height="30" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M2 0h1v2h-1zM6 0h1v2h-1zM0 1h9v8h-9z" fill="#3b2a52" />
                        <path key="1" d="M1 3h7v5h-7z" fill="#fff8ec" />
                        <path key="2" d="M1 2h7v1h-7z" fill="#e8475a" />
                        <path key="3" d="M2 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1z" fill="#8fd0ff" />
                        <path key="4" d="M6 6h1v1h-1z" fill="#ff9bb8" />
                      </svg>
                      <span key="1|11.1mmldf8">
                        <Fragment key="0">{""}{$text(v.evBtn, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n          "}
                    <button key="3" className="capy-btn bb-btn home-mini" type="button" onClick={v.openCode} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "4px 22px", boxSizing: "border-box", background: "#ffe27a", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", boxShadow: "inset 0 -6px 0 #e0b84a, inset 0 4px 0 rgba(255, 255, 255, 0.55), 0 6px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                      {"\n          "}
                      <svg key="1" width="30" height="30" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 1h2v1h-2zM6 1h2v1h-2zM0 2h9v3h-9zM1 5h7v4h-7z" fill="#3b2a52" />
                        <path key="1" d="M1 3h7v1h-7zM2 5h5v3h-5z" fill="#ff9bb8" />
                        <path key="2" d="M4 2h1v7h-1zM1 3h7v1h-7z" fill="#ffd36e" />
                        <path key="3" d="M2 1h1v1h-1zM6 1h1v1h-1z" fill="#ffd36e" />
                      </svg>
                      {"\n          "}
                      <span key="3|13.822hys">
                        <Fragment key="0">{""}{$text(v.codeBtn, 1)}{""}</Fragment>
                      </span>
                      {"\n        "}
                    </button>
                    {"\n          "}
                    <button key="5" className="capy-btn bb-btn home-mini" type="button" onClick={v.openWear} style={{ background: "#ffc4dd", boxShadow: "inset 0 -6px 0 #e0668e, inset 0 4px 0 rgba(255, 255, 255, 0.55), 0 6px 0 #3b2a52", display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "4px 22px", boxSizing: "border-box", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                      {"\n            "}
                      <svg key="1" width="30" height="28" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h3v1h-3zM6 0h3v1h-3zM0 1h10v3h-10zM2 4h6v5h-6z" fill="#3b2a52" />
                        <path key="1" d="M1 1h2v2h-2zM7 1h2v2h-2zM3 1h4v1h-4zM3 2h4v6h-4zM2 2h1v1h-1zM7 2h1v1h-1z" fill="#ff9bb8" />
                        <path key="2" d="M3 5h4v1h-4z" fill="#ffd36e" />
                        <path key="3" d="M4 3h1v1h-1z" fill="#ffffff" />
                      </svg>
                      {"\n            "}
                      <span key="3|13.1dcg14">
                        <Fragment key="0">{""}{$text(v.wearBtn, 1)}{""}</Fragment>
                      </span>
                      {"\n          "}
                    </button>
                    {"\n          "}
                    {v.hasEvent ? (
                      <Fragment key="7">
                        <button key="0" className="capy-btn bb-btn home-mini" type="button" onClick={v.openSouv} style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "4px 22px", boxSizing: "border-box", background: "#a6e8b0", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", boxShadow: "inset 0 -6px 0 #6fcf88, inset 0 4px 0 rgba(255, 255, 255, 0.55), 0 6px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                          <svg key="0" width="30" height="28" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
                            <path key="0" d="M3 0h4v1h-4zM2 1h1v2h-1zM7 1h1v2h-1zM0 3h10v6h-10z" fill="#3b2a52" />
                            <path key="1" d="M1 4h8v4h-8z" fill="#ffd36e" />
                            <path key="2" d="M1 4h8v1h-8z" fill="#ff7aa2" />
                            <path key="3" d="M4 5h2v2h-2z" fill="#e8475a" />
                          </svg>
                          <span key="1|13.bueqfa">
                            <Fragment key="0">{""}{$text(v.souvBtn, 1)}{""}</Fragment>
                          </span>
                        </button>
                      </Fragment>
                    ) : null}
                    {"\n        "}
                  </div>
                  {"\n        "}
                  {v.souvOpen ? (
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
                  ) : null}
                  {"\n        "}
                  {v.wearOpen ? (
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
                  ) : null}
                  {"\n        "}
                  {v.adminAuth ? (
                    <Fragment key="15">
                      {"\n          "}
                      <div key="1" role="dialog" aria-modal="true" aria-label={v.pwTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.5)" }}>
                        {"\n            "}
                        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "480px", boxSizing: "border-box", padding: "18px 22px", background: "#2b2340", color: "#fff3c4", border: "4px solid #ffd36e", borderRadius: "18px", boxShadow: "0 8px 0 #1a1428", display: "flex", flexDirection: "column", gap: "12px" }}>
                          {"\n              "}
                          <h2 key="1|13.1oamrz2" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1", color: "#ffd36e" }}>
                            <Fragment key="0">{""}{$text(v.pwTitle, 1)}{""}</Fragment>
                          </h2>
                          {"\n              "}
                          <p key="3|9.7e99v1" style={{ margin: "0", fontSize: "23px", lineHeight: "1.15" }}>
                            <Fragment key="0">{""}{$text(v.pwQ, 1)}{""}</Fragment>
                          </p>
                          {"\n              "}
                          <input key="5" ref={v.setPwInput} type="password" autocomplete="off" spellcheck="false" maxlength="40" aria-label={v.pwQ} placeholder={v.pwPh} onInput={v.onPwInput} onKeyDown={v.onPwKey} style={{ width: "100%", boxSizing: "border-box", minHeight: "50px", padding: "6px 14px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #ffd36e", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px", outline: "none" }} />
                          {"\n              "}
                          {v.pwErr ? (
                            <Fragment key="7">
                              <p key="0|11.qtoler" role="status" style={{ margin: "0", padding: "4px 12px", background: "#ffd6e2", color: "#3b2a52", border: "3px solid #3b2a52", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.pwMsg, 1)}{""}</Fragment>
                              </p>
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          <div key="9" style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
                            {"\n                "}
                            <button key="1|15.5ru9pi" className="capy-btn" type="button" onClick={v.closePw} style={{ background: "#fff8ec", minHeight: "48px", padding: "4px 22px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                              <Fragment key="0">{""}{$text(v.codeClose, 1)}{""}</Fragment>
                            </button>
                            {"\n                "}
                            <button key="3|10.utqdg2" className="capy-btn" type="button" onClick={v.checkPw} style={{ background: "#ffd36e", minHeight: "48px", padding: "4px 22px", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                              <Fragment key="0">{""}{$text(v.pwGo, 1)}{""}</Fragment>
                            </button>
                            {"\n              "}
                          </div>
                          {"\n            "}
                        </div>
                        {"\n          "}
                      </div>
                      {"\n        "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.adminOpen ? (
                    <Fragment key="17">
                      {"\n          "}
                      <div key="1" role="dialog" aria-modal="true" aria-label={v.adminTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
                        {"\n            "}
                        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "560px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "10px" }}>
                          {"\n              "}
                          <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <h2 key="0|16.ns4ds0" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>
                              <Fragment key="0">{""}{$text(v.adminTitle, 1)}{""}</Fragment>
                            </h2>
                            <button key="1" className="capy-btn" type="button" aria-label={v.codeClose} title={v.codeClose} onClick={v.closeAdmin} style={{ marginLeft: "auto", width: "46px", height: "46px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#ff5c6c", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52" }}>
                              <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                                <path key="0" d="M0 0h2v1h-2zM5 0h2v1h-2zM1 1h2v1h-2zM4 1h2v1h-2zM2 2h3v1h-3zM3 3h1v1h-1zM2 4h3v1h-3zM1 5h2v1h-2zM4 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2z" fill="#ffffff" />
                              </svg>
                            </button>
                          </div>
                          {"\n              "}
                          {v.adminGiftShow ? (
                            <Fragment key="3">
                              <p key="0|19.xcq8ct" role="status" style={{ margin: "0", padding: "4px 12px", background: "#fff3c4", border: "3px solid #3b2a52", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.adminGiftText, 1)}{""}</Fragment>
                              </p>
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          <Fragment key="5">
                            {$list(v.adminList).map((ac, $index) => (
                              <Fragment key={$index}>
                                {"\n                "}
                                <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "6px 10px", background: "#f6efff", border: "3px solid #3b2a52" }}>
                                  {"\n                  "}
                                  <span key="1|52.13rzyiu" style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
                                    <span key="0|13.15xb8xu" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", letterSpacing: "1px", userSelect: "all", WebkitUserSelect: "all" }}>
                                      <Fragment key="0">{""}{$text(ac?.code, 1)}{""}</Fragment>
                                    </span>
                                    <span key="1|13.12bvdnf" style={{ fontSize: "20px", lineHeight: "1.1", color: "#6b4f8a" }}>
                                      <Fragment key="0">{""}{$text(ac?.what, 1)}{""}</Fragment>
                                    </span>
                                  </span>
                                  {"\n                  "}
                                  {ac?.used ? (
                                    <Fragment key="3">
                                      <span key="0|18.z4d9w8" style={{ flex: "none", padding: "2px 10px", background: "#a6e8b0", border: "3px solid #3b2a52", fontSize: "19px" }}>
                                        <Fragment key="0">{""}{$text(ac?.usedLabel, 1)}{""}</Fragment>
                                      </span>
                                    </Fragment>
                                  ) : null}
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
                  ) : null}
                  {"\n        "}
                  {v.homeSetOpen ? (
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
                  ) : null}
                  {"\n        "}
                  {v.evInfoOpen ? (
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
                  ) : null}
                  {"\n        "}
                  {v.evPickOpen ? (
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
                  ) : null}
                  {"\n        "}
                  {v.crownGift ? (
                    <Fragment key="25">
                      {"\n          "}
                      <div key="1" role="dialog" aria-modal="true" aria-label={v.crownTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
                        {"\n            "}
                        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "480px", boxSizing: "border-box", padding: "22px", background: "#fff0f6", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}>
                          {"\n              "}
                          {v.hasSpr ? (
                            <Fragment key="1">
                              <img key="0" className="capy-bob" src={v.crownSrc} alt="" style={{ width: "110px", height: "auto", imageRendering: "crisp-edges" }} ref={$css("width: 110px; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          <h2 key="3|16.1rk1hls" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "32px", lineHeight: "1.1" }}>
                            <Fragment key="0">{""}{$text(v.crownTitle, 1)}{""}</Fragment>
                          </h2>
                          {"\n              "}
                          <p key="5|15.refm2r" style={{ margin: "0", fontSize: "23px", lineHeight: "1.2" }}>
                            <Fragment key="0">{""}{$text(v.crownText, 1)}{""}</Fragment>
                          </p>
                          {"\n              "}
                          <button key="7|13.us41aw" className="capy-btn" type="button" onClick={v.closeCrown} style={{ minHeight: "50px", padding: "4px 30px", background: "#ffd36e", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                            <Fragment key="0">{""}{$text(v.crownOk, 1)}{""}</Fragment>
                          </button>
                          {"\n            "}
                        </div>
                        {"\n          "}
                      </div>
                      {"\n        "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                  {v.xuOpen ? (
                    <Fragment key="27">
                      {"\n          "}
                      <div key="1" role="dialog" aria-modal="true" aria-label={v.xuTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
                        {"\n            "}
                        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "520px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "10px" }}>
                          {"\n              "}
                          <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <svg key="0" width="30" height="30" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                              <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                              <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                              <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                            </svg>
                            <h2 key="1|13.7uwb8i" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>
                              <Fragment key="0">{""}{$text(v.xuLabel, 1)}{""}</Fragment>
                            </h2>
                          </div>
                          {"\n              "}
                          {v.gemInfo ? (
                            <Fragment key="3">
                              {"\n              "}
                              <p key="1|13.kkum2n" style={{ margin: "0", fontSize: "22px", lineHeight: "1.15" }}>
                                <Fragment key="0">{""}{$text(v.xuInfo1, 1)}{""}</Fragment>
                              </p>
                              {"\n              "}
                              <p key="3|13.kkvdsw" style={{ margin: "0", padding: "4px 10px", background: "#fff3c4", border: "3px solid #3b2a52", fontSize: "21px", lineHeight: "1.15" }}>
                                <Fragment key="0">{""}{$text(v.xuInfo2, 1)}{""}</Fragment>
                              </p>
                              {"\n              "}
                              <p key="5|13.kkw5j5" style={{ margin: "0", padding: "4px 10px", background: "#dff5e3", border: "3px solid #3b2a52", fontSize: "21px", lineHeight: "1.15" }}>
                                <Fragment key="0">{""}{$text(v.xuInfo3, 1)}{""}</Fragment>
                              </p>
                              {"\n              "}
                              <p key="7|13.kkwx9e" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a" }}>
                                <Fragment key="0">{""}{$text(v.xuInfo4, 1)}{""}</Fragment>
                              </p>
                              {"\n              "}
                              <button key="9" className="capy-btn" type="button" onClick={v.gemShow} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "54px", padding: "4px 18px", background: "#a6e8b0", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                                <svg key="0" width="28" height="24" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                                  <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                                  <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                                  <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                                  <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                                </svg>
                                <span key="1|18.he7n8h">
                                  <Fragment key="0">{""}{$text(v.gemMoreLabel, 1)}{""}</Fragment>
                                </span>
                              </button>
                              {"\n              "}
                              <button key="11|15.5ru9pi" className="capy-btn" type="button" onClick={v.closeXu} style={{ alignSelf: "center", minHeight: "48px", padding: "4px 28px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.codeClose, 1)}{""}</Fragment>
                              </button>
                              {"\n              "}
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          {v.gemView ? (
                            <Fragment key="5">
                              {"\n                "}
                              <h3 key="1" style={{ margin: "0", display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                                <svg key="0" width="28" height="24" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                                  <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                                  <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                                  <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                                  <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                                </svg>
                                <Fragment key="1">{""}{$text(v.gemTitle, 1)}{""}</Fragment>
                              </h3>
                              {"\n                "}
                              <Fragment key="3">
                                {$list(v.gemRows).map((gr, $index) => (
                                  <Fragment key={$index}>
                                    {"\n                  "}
                                    <div key="1" style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "8px 12px", background: "#eef7ff", border: "3px solid #3b2a52", borderRadius: "12px" }}>
                                      {"\n                    "}
                                      <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        {"\n                      "}
                                        <svg key="1" width="28" height="24" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                                          <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                                          <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                                          <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                                          <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                                        </svg>
                                        {"\n                      "}
                                        <div key="3|52.30ojsb" style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexDirection: "column" }}>
                                          <span key="0|14.1ta0zgc" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "23px", lineHeight: "1.1" }}>
                                            <Fragment key="0">{""}{$text(gr?.label, 1)}{""}</Fragment>
                                          </span>
                                          <span key="1|12.uxw3qe" style={{ fontSize: "18px", color: "#6b4f8a" }}>
                                            <Fragment key="0">{""}{$text(gr?.sub, 1)}{""}</Fragment>
                                          </span>
                                        </div>
                                        {"\n                      "}
                                        {gr?.can ? (
                                          <Fragment key="5">
                                            <button key="0|17.12f2qik" className="capy-btn" type="button" onClick={gr?.claim} style={{ flex: "none", minHeight: "46px", minWidth: "88px", padding: "2px 16px", background: "#4fae66", color: "#ffffff", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #2f6e3e", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                                              <Fragment key="0">{""}{$text(gr?.getLabel, 1)}{""}</Fragment>
                                            </button>
                                          </Fragment>
                                        ) : null}
                                        {"\n                      "}
                                        {gr?.done ? (
                                          <Fragment key="7">
                                            <span key="0|18.3yhm9u" style={{ flex: "none", padding: "4px 12px", background: "#dff5e3", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "19px" }}>
                                              <Fragment key="0">{""}{$text(gr?.doneLabel, 1)}{""}</Fragment>
                                            </span>
                                          </Fragment>
                                        ) : null}
                                        {"\n                    "}
                                      </div>
                                      {"\n                    "}
                                      {gr?.open ? (
                                        <Fragment key="3">
                                          <div key="0" style={{ display: "flex", gap: "8px" }}>
                                            {"\n                      "}
                                            <input key="1" ref={v.setGemInput} type="text" autocomplete="off" spellcheck="false" maxlength="30" aria-label={v.gemPh} placeholder={v.gemPh} onInput={v.onGemInput} onKeyDown={v.onGemKey} style={{ flex: "1 1 auto", minWidth: "0", minHeight: "46px", boxSizing: "border-box", padding: "4px 12px", background: "#ffffff", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px", outline: "none" }} />
                                            {"\n                      "}
                                            <button key="3|16.1am7n9k" className="capy-btn" type="button" onClick={v.gemConfirm} style={{ flex: "none", minHeight: "46px", padding: "2px 14px", background: "#4fae66", color: "#ffffff", border: "3px solid #3b2a52", borderRadius: "10px", boxShadow: "0 4px 0 #2f6e3e", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                                              <Fragment key="0">{""}{$text(v.gemOkLabel, 1)}{""}</Fragment>
                                            </button>
                                            {"\n                    "}
                                          </div>
                                        </Fragment>
                                      ) : null}
                                      {"\n                  "}
                                    </div>
                                    {"\n                "}
                                  </Fragment>
                                ))}
                              </Fragment>
                              {"\n                "}
                              {v.gemErr ? (
                                <Fragment key="5">
                                  <p key="0|12.2hq0ad" role="status" style={{ margin: "0", padding: "4px 10px", background: "#ffd6e2", border: "3px solid #3b2a52", borderRadius: "10px", fontSize: "21px" }}>
                                    <Fragment key="0">{""}{$text(v.gemMsg, 1)}{""}</Fragment>
                                  </p>
                                </Fragment>
                              ) : null}
                              {"\n                "}
                              {v.gemGood ? (
                                <Fragment key="7">
                                  <p key="0|12.2hq0ad" role="status" style={{ margin: "0", padding: "4px 10px", background: "#a6e8b0", border: "3px solid #3b2a52", borderRadius: "10px", fontSize: "21px" }}>
                                    <Fragment key="0">{""}{$text(v.gemMsg, 1)}{""}</Fragment>
                                  </p>
                                </Fragment>
                              ) : null}
                              {"\n                "}
                              <button key="9|13.1cpirzz" className="capy-btn" type="button" onClick={v.gemHide} style={{ alignSelf: "center", minHeight: "48px", padding: "4px 24px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.gemBack, 1)}{""}</Fragment>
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
                  ) : null}
                  {"\n        "}
                  {v.codeOpen ? (
                    <Fragment key="29">
                      {"\n          "}
                      <div key="1" role="dialog" aria-modal="true" aria-label={v.codeTitle} style={{ position: "fixed", inset: "0", zIndex: "30", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.4)" }}>
                        {"\n            "}
                        <div key="1" className="capy-panel" style={{ width: "100%", maxWidth: "520px", boxSizing: "border-box", padding: "18px 22px", background: "#fff8ec", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52", display: "flex", flexDirection: "column", gap: "12px" }}>
                          {"\n              "}
                          <div key="1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <svg key="0" width="30" height="30" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M1 1h2v1h-2zM6 1h2v1h-2zM0 2h9v3h-9zM1 5h7v4h-7z" fill="#3b2a52" />
                              <path key="1" d="M1 3h7v1h-7zM2 5h5v3h-5z" fill="#ff9bb8" />
                              <path key="2" d="M4 2h1v7h-1zM1 3h7v1h-7z" fill="#ffd36e" />
                              <path key="3" d="M2 1h1v1h-1zM6 1h1v1h-1z" fill="#ffd36e" />
                            </svg>
                            <h2 key="1|15.1srioky" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>
                              <Fragment key="0">{""}{$text(v.codeTitle, 1)}{""}</Fragment>
                            </h2>
                          </div>
                          {"\n              "}
                          <p key="3|14.vtlow3" style={{ margin: "0", fontSize: "21px", lineHeight: "1.15", color: "#6b4f8a" }}>
                            <Fragment key="0">{""}{$text(v.codeHint, 1)}{""}</Fragment>
                          </p>
                          {"\n              "}
                          <input key="5" ref={v.setCodeInput} type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" aria-label={v.codeTitle} placeholder={v.codePh} onInput={v.onCodeInput} onKeyDown={v.onCodeKey} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "6px 14px", background: "#ffffff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", letterSpacing: "2px", textTransform: "uppercase", outline: "none" }} />
                          {"\n              "}
                          {v.codeErr ? (
                            <Fragment key="7">
                              <p key="0|13.f5ikhj" role="status" style={{ margin: "0", padding: "4px 12px", background: "#ffd6e2", border: "3px solid #3b2a52", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.codeMsg, 1)}{""}</Fragment>
                              </p>
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          {v.codeGood ? (
                            <Fragment key="9">
                              <p key="0|13.f5ikhj" role="status" style={{ margin: "0", padding: "4px 12px", background: "#a6e8b0", border: "3px solid #3b2a52", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.codeMsg, 1)}{""}</Fragment>
                              </p>
                            </Fragment>
                          ) : null}
                          {"\n              "}
                          <div key="11" style={{ display: "flex", gap: "12px", justifyContent: "flex-end", flexWrap: "wrap" }}>
                            {"\n                "}
                            <button key="1|15.5ru9pi" className="capy-btn" type="button" onClick={v.closeCode} style={{ minHeight: "48px", padding: "4px 20px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                              <Fragment key="0">{""}{$text(v.codeClose, 1)}{""}</Fragment>
                            </button>
                            {"\n                "}
                            <button key="3|12.1v2atpi" className="capy-btn" type="button" onClick={v.redeemCode} style={{ minHeight: "48px", padding: "4px 24px", background: "#a6e8b0", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                              <Fragment key="0">{""}{$text(v.codeGo, 1)}{""}</Fragment>
                            </button>
                            {"\n              "}
                          </div>
                          {"\n            "}
                        </div>
                        {"\n          "}
                      </div>
                      {"\n        "}
                    </Fragment>
                  ) : null}
                  {"\n      "}
                </Fragment>
              ) : null}
              {"\n      "}
              {v.isGames ? (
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
              ) : null}
              {"\n      "}
              {v.isMode ? (
                <Fragment key="9">
                  {"\n      "}
                  <h1 key="1|10.phij82" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "40px", lineHeight: "1", textAlign: "center" }}>
                    <Fragment key="0">{""}{$text(v.T?.k0, 1)}{""}</Fragment>
                  </h1>
                  {"\n      "}
                  <div key="3" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", width: "100%", maxWidth: "560px" }}>
                    {"\n        "}
                    <p key="1|17.mrtkpo" style={{ margin: "0", fontSize: "22px", textAlign: "center" }}>
                      <Fragment key="0">{""}{$text(v.onlineTitle, 1)}{""}</Fragment>
                    </p>
                    {"\n        "}
                    <div key="3" role="group" aria-label={v.onlineTitle} style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", width: "100%" }}>
                      {"\n          "}
                      {v.isSolo ? (
                        <Fragment key="1">
                          <button key="0" className="capy-btn" type="button" aria-pressed="true" onClick={v.playSolo} style={{ background: "#a6e8b0", boxShadow: "0 5px 0 #3b2a52", flex: "1 1 200px", maxWidth: "260px", minHeight: "56px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "6px 16px", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                            <svg key="0" width="24" height="24" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M3 0h2v1h-2zM2 1h4v3h-4zM3 4h2v1h-2zM1 5h6v3h-6z" fill="#3b2a52" />
                            </svg>
                            <span key="1|17.cpim9x">
                              <Fragment key="0">{"✓ "}{$text(v.soloLabel, 1)}{""}</Fragment>
                            </span>
                          </button>
                          <button key="1" className="capy-btn" type="button" aria-pressed="false" onClick={v.playOnlineFn} style={{ background: "#fff8ec", boxShadow: "0 5px 0 #c9b6ff", flex: "1 1 200px", maxWidth: "260px", minHeight: "56px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "6px 16px", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                            <svg key="0" width="30" height="24" viewBox="0 0 11 8" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M2 0h2v1h-2zM1 1h4v2h-4zM2 3h2v1h-2zM0 5h6v3h-6zM7 0h2v1h-2zM6 1h4v2h-4zM7 3h2v1h-2zM6 5h5v3h-5z" fill="#3b2a52" />
                              <path key="1" d="M9 0h2v2h-2z" fill="#4fae66" />
                            </svg>
                            <span key="1|17.q08r8a">
                              <Fragment key="0">{""}{$text(v.onlineLabel, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ) : null}
                      {"\n          "}
                      {v.isOnline ? (
                        <Fragment key="3">
                          <button key="0" className="capy-btn" type="button" aria-pressed="false" onClick={v.playSolo} style={{ background: "#fff8ec", boxShadow: "0 5px 0 #c9b6ff", flex: "1 1 200px", maxWidth: "260px", minHeight: "56px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "6px 16px", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                            <svg key="0" width="24" height="24" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M3 0h2v1h-2zM2 1h4v3h-4zM3 4h2v1h-2zM1 5h6v3h-6z" fill="#3b2a52" />
                            </svg>
                            <span key="1|15.1d8puqa">
                              <Fragment key="0">{""}{$text(v.soloLabel, 1)}{""}</Fragment>
                            </span>
                          </button>
                          <button key="1" className="capy-btn" type="button" aria-pressed="true" onClick={v.playOnlineFn} style={{ background: "#8fd0ff", boxShadow: "0 5px 0 #3b2a52", flex: "1 1 200px", maxWidth: "260px", minHeight: "56px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "6px 16px", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "16px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                            <svg key="0" width="30" height="24" viewBox="0 0 11 8" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M2 0h2v1h-2zM1 1h4v2h-4zM2 3h2v1h-2zM0 5h6v3h-6zM7 0h2v1h-2zM6 1h4v2h-4zM7 3h2v1h-2zM6 5h5v3h-5z" fill="#3b2a52" />
                              <path key="1" d="M9 0h2v2h-2z" fill="#4fae66" />
                            </svg>
                            <span key="1|19.ihgqh9">
                              <Fragment key="0">{"✓ "}{$text(v.onlineLabel, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ) : null}
                      {"\n        "}
                    </div>
                    {"\n        "}
                    {v.onlineAsk ? (
                      <Fragment key="5">
                        {"\n          "}
                        <div key="1" style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%", maxWidth: "520px", padding: "10px 12px", boxSizing: "border-box", background: "#e8f6ff", border: "4px solid #3b2a52", borderRadius: "14px" }}>
                          {"\n            "}
                          <label key="1|11.ei2ocn" htmlFor="capy-name" style={{ fontSize: "20px", textAlign: "center" }}>
                            <Fragment key="0">{""}{$text(v.nameQ, 1)}{""}</Fragment>
                          </label>
                          {"\n            "}
                          <div key="3" style={{ display: "flex", gap: "8px" }}>
                            {"\n              "}
                            <input key="1" id="capy-name" ref={v.setNameInput} type="text" autocomplete="nickname" spellcheck="false" maxlength="16" placeholder={v.namePh} onInput={v.onNameInput} onKeyDown={v.onNameKey} style={{ flex: "1 1 auto", minWidth: "0", minHeight: "50px", boxSizing: "border-box", padding: "6px 12px", background: "#ffffff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px", outline: "none" }} />
                            {"\n              "}
                            <button key="3|15.xdpekl" className="capy-btn" type="button" onClick={v.joinOnline} style={{ flex: "none", minHeight: "50px", padding: "4px 18px", background: "#8fd0ff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                              <Fragment key="0">{""}{$text(v.joinLabel, 1)}{""}</Fragment>
                            </button>
                            {"\n            "}
                          </div>
                          {"\n          "}
                        </div>
                        {"\n        "}
                      </Fragment>
                    ) : null}
                    {"\n        "}
                    {v.hasOnlineMsg ? (
                      <Fragment key="7">
                        <p key="0|15.50619d" role="status" style={{ margin: "0", maxWidth: "520px", padding: "4px 12px", textAlign: "center", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "10px", fontSize: "19px", lineHeight: "1.15" }}>
                          <Fragment key="0">{""}{$text(v.onlineMsg, 1)}{""}</Fragment>
                        </p>
                      </Fragment>
                    ) : null}
                    {"\n      "}
                  </div>
                  {"\n      "}
                  <p key="5|11.1nudjal" style={{ margin: "0", fontSize: "26px", textAlign: "center" }}>
                    <Fragment key="0">{""}{$text(v.T?.k65, 1)}{""}</Fragment>
                  </p>
                  {"\n      "}
                  <div key="7" style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", width: "100%", maxWidth: "740px" }}>
                    {"\n      "}
                    <button key="1" className="capy-btn" type="button" onClick={v.pickDesktop} style={{ flex: "1 1 260px", maxWidth: "340px", minHeight: "190px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", padding: "20px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "6px 6px 0 #c9b6ff", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "center" }}>
                      {"\n        "}
                      <svg key="1" width="56" height="48" viewBox="0 0 14 12" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M0 0h14v9h-14z" fill="#3b2a52" />
                        <path key="1" d="M1 1h12v7h-12z" fill="#bfe6ff" />
                        <path key="2" d="M2 2h4v1h-4z" fill="#ffffff" />
                        <path key="3" d="M6 9h2v2h-2zM3 11h8v1h-8z" fill="#3b2a52" />
                      </svg>
                      {"\n        "}
                      <span key="3|11.1nrjv1l" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>
                        <Fragment key="0">{""}{$text(v.T?.k25, 1)}{""}</Fragment>
                      </span>
                      {"\n        "}
                      <span key="5|11.1nueb0u" style={{ fontSize: "21px", lineHeight: "1.15", color: "#6b4f8a" }}>
                        <Fragment key="0">{""}{$text(v.T?.k66, 1)}{""}</Fragment>
                      </span>
                      {"\n      "}
                    </button>
                    {"\n      "}
                    <button key="3" className="capy-btn" type="button" onClick={v.pickMobile} style={{ flex: "1 1 260px", maxWidth: "340px", minHeight: "190px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", padding: "20px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "6px 6px 0 #ff9bb8", fontFamily: "'VT323', ui-monospace, monospace", textAlign: "center" }}>
                      {"\n        "}
                      <svg key="1" width="56" height="48" viewBox="0 0 14 12" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M0 2h14v8h-14z" fill="#3b2a52" />
                        <path key="1" d="M2 3h10v6h-10z" fill="#ffd1e0" />
                        <path key="2" d="M3 6h2v2h-2zM10 5h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM10 7h1v1h-1z" fill="#3b2a52" />
                      </svg>
                      {"\n        "}
                      <span key="3|11.1nrj3bc" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px", lineHeight: "1.1" }}>
                        <Fragment key="0">{""}{$text(v.T?.k24, 1)}{""}</Fragment>
                      </span>
                      {"\n        "}
                      <span key="5|11.1nuf2r3" style={{ fontSize: "21px", lineHeight: "1.15", color: "#6b4f8a" }}>
                        <Fragment key="0">{""}{$text(v.T?.k67, 1)}{""}</Fragment>
                      </span>
                      {"\n      "}
                    </button>
                    {"\n      "}
                  </div>
                  {"\n      "}
                  <p key="9|11.1nufuhc" style={{ margin: "0", fontSize: "20px", color: "#6b4f8a", textAlign: "center" }}>
                    <Fragment key="0">{""}{$text(v.T?.k68, 1)}{""}</Fragment>
                  </p>
                  {"\n        "}
                  <button key="11|11.1nucrkc" className="capy-btn" type="button" onClick={v.backHome} style={{ minHeight: "44px", padding: "2px 20px", background: "#e8deff", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k64, 1)}{""}</Fragment>
                  </button>
                  {"\n      "}
                </Fragment>
              ) : null}
              {"\n      "}
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </Fragment>
      ) : null}
      {"\n\n  "}
      {v.isMukbang ? (
        <Fragment key="11">
          {"\n    "}
          <div key="1" className={v.mkRootCls} style={{ position: "fixed", inset: "0", zIndex: "21", overflow: "auto", background: "#fff0e6", color: "#3b2a52", fontFamily: "'VT323', ui-monospace, monospace" }}>
            {"\n      "}
            <div key="1" className="mk-wrap" style={{ maxWidth: "820px", margin: "0 auto", padding: "16px 16px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "12px" }}>
              {"\n        "}
              <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                {"\n          "}
                <button key="1|17.niknge" className="capy-btn" type="button" onClick={v.closeMukbang} style={{ minHeight: "44px", padding: "2px 16px", background: "#e8deff", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px" }}>
                  <Fragment key="0">{""}{$text(v.mkBackLabel, 1)}{""}</Fragment>
                </button>
                {"\n          "}
                <h1 key="3|13.o8j0kv" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", lineHeight: "1" }}>
                  <Fragment key="0">{""}{$text(v.mkTitle, 1)}{""}</Fragment>
                </h1>
                {"\n          "}
                <div key="5" className="capy-chip" role="status" aria-live="polite" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 14px", background: "#fff3c4", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                  <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                    <path key="0" d="M2 0h3v1h-3zM1 1h5v1h-5zM0 2h7v3h-7zM1 5h5v1h-5zM2 6h3v1h-3z" fill="#d9a12b" />
                    <path key="1" d="M2 1h3v1h-3zM1 2h5v3h-5zM2 5h3v1h-3z" fill="#ffd86b" />
                    <path key="2" d="M3 2h1v3h-1z" fill="#d9a12b" />
                  </svg>
                  <span key="1|18.tg65qt">
                    <Fragment key="0">{""}{$text(v.mkMoneyLabel, 1)}{""}</Fragment>
                  </span>
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              {v.mkEvOn ? (
                <Fragment key="3">
                  <div key="0" className={v.mkEvBarCls}>
                    {v.mkEvHasIcon ? (
                      <Fragment key="0">
                        <img key="0" src={v.mkEvTokIcon} alt="" />
                      </Fragment>
                    ) : null}
                    <span key="1|13.1vdgail">
                      <Fragment key="0">{""}{$text(v.mkEvBar, 1)}{""}</Fragment>
                    </span>
                  </div>
                </Fragment>
              ) : null}
              {"\n        "}
              {v.mkHasMsg ? (
                <Fragment key="5">
                  <p key="0|11.1rano" role="status" style={{ margin: "0", padding: "6px 12px", background: "#ffd6e2", border: "3px solid #3b2a52", borderRadius: "12px", fontSize: "21px", lineHeight: "1.15" }}>
                    <Fragment key="0">{""}{$text(v.mkMsg, 1)}{""}</Fragment>
                  </p>
                </Fragment>
              ) : null}
              {"\n        "}
              {v.mkHasGood ? (
                <Fragment key="7">
                  <p key="0|11.1rano" role="status" style={{ margin: "0", padding: "6px 12px", background: "#a6e8b0", border: "3px solid #3b2a52", borderRadius: "12px", fontSize: "21px", lineHeight: "1.15" }}>
                    <Fragment key="0">{""}{$text(v.mkMsg, 1)}{""}</Fragment>
                  </p>
                </Fragment>
              ) : null}
              {"\n\n        "}
              {v.mkTable ? (
                <Fragment key="9">
                  {"\n          "}
                  <div key="1" className={v.mkSceneCls}>
                    {"\n            "}
                    {v.mkLiveEnd ? (
                      <Fragment key="1">
                        <div key="0" className="mk-liveend" role="dialog" aria-label={v.mkEndTitle}>
                          <b key="0|16.60j9pi">
                            <Fragment key="0">{""}{$text(v.mkEndTitle, 1)}{""}</Fragment>
                          </b>
                          <img key="1" src={v.mkMe0} alt="" />
                          <span key="2|18.1g6ijih">
                            <Fragment key="0">{""}{$text(v.mkEndViewers, 1)}{""}</Fragment>
                          </span>
                          <span key="3|17.8qgab">
                            <Fragment key="0">{""}{$text(v.mkEndEarned, 1)}{""}</Fragment>
                          </span>
                          <span key="4|16.fz6zzf" className="bonus">
                            <Fragment key="0">{""}{$text(v.mkEndBonus, 1)}{""}</Fragment>
                          </span>
                          <button key="5|14.1p3i5pk" className="capy-btn" type="button" onClick={v.mkEndTake}>
                            <Fragment key="0">{""}{$text(v.mkEndBtn, 1)}{""}</Fragment>
                          </button>
                        </div>
                      </Fragment>
                    ) : null}
                    {"\n            "}
                    {v.mkHasFloat ? (
                      <Fragment key="3">
                        <span key="0|13.jhygf7" className="mk-float" aria-hidden="true">
                          <Fragment key="0">{""}{$text(v.mkFloat, 1)}{""}</Fragment>
                        </span>
                      </Fragment>
                    ) : null}
                    {v.mkHasFloat2 ? (
                      <Fragment key="4">
                        <span key="0|14.46w985" className="mk-float ev" aria-hidden="true">
                          <Fragment key="0">{""}{$text(v.mkFloat2, 1)}{""}</Fragment>
                        </span>
                      </Fragment>
                    ) : null}
                    {"\n            "}
                    <div key="6" className="mk-wall" aria-hidden="true" />
                    {v.mkHasDeco ? (
                      <Fragment key="7">
                        <div key="0" className="mk-deco" aria-hidden="true">
                          <Fragment key="0">
                            {$list(v.mkDeco).map((dc, $index) => (
                              <Fragment key={$index}>
                                <img key="0" className={dc?.cls} src={dc?.src} alt="" />
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                      </Fragment>
                    ) : null}
                    {"\n            "}
                    {v.mkLive ? (
                      <Fragment key="9">
                        <div key="0" className="mk-livehead">
                          <span key="0" className="mk-liveav">
                            <img key="0" src={v.mkMe0} alt="" />
                          </span>
                          <span key="1|17.1uezlmn" className="mk-livet">
                            <Fragment key="0">{""}{$text(v.mkLiveTitle, 1)}{""}</Fragment>
                          </span>
                          <span key="2|6.1yo0u7r" className="mk-livebadge">
                            • LIVE
                          </span>
                          <span key="3|18.nwaicw" className="mk-eye">
                            <Fragment key="0">{"👁 "}{$text(v.mkViewers, 1)}{""}</Fragment>
                          </span>
                        </div>
                        {"\n              "}
                        <div key="2" className="mk-chatbox" role="log" aria-live="polite">
                          <Fragment key="0">
                            {$list(v.mkChat).map((ch, $index) => (
                              <Fragment key={$index}>
                                <div key="0|34.1sn8a90" className={ch?.cls}>
                                  <b key="0|13.5n8cwf">
                                    <Fragment key="0">{""}{$text(ch?.name, 1)}{""}</Fragment>
                                  </b>
                                  <Fragment key="1">{" "}{$text(ch?.text, 1)}{""}</Fragment>
                                </div>
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                        {"\n              "}
                        <div key="4" className="mk-emos" aria-hidden="true">
                          <Fragment key="0">
                            {$list(v.mkFx).map((fx, $index) => (
                              <Fragment key={$index}>
                                <span key="0|11.bjyb70" className={fx?.cls}>
                                  <Fragment key="0">{""}{$text(fx?.ch, 1)}{""}</Fragment>
                                </span>
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                        {"\n              "}
                        {v.mkGift ? (
                          <Fragment key="6">
                            <div key="0" className="mk-gift">
                              <span key="0|19.1ner9rt">
                                <Fragment key="0">{"🎁 "}{$text(v.mkGiftText, 1)}{""}</Fragment>
                              </span>
                              <b key="1|15.13ls56h">
                                <Fragment key="0">{""}{$text(v.mkGiftAmt, 1)}{""}</Fragment>
                              </b>
                              <button key="2|15.14dw9az" className="capy-btn" type="button" onClick={v.mkGiftTake}>
                                <Fragment key="0">{""}{$text(v.mkGiftBtn, 1)}{""}</Fragment>
                              </button>
                            </div>
                          </Fragment>
                        ) : null}
                      </Fragment>
                    ) : null}
                    {"\n            "}
                    <div key="11" className={v.mkChewCls} aria-hidden="true">
                      <img key="0" className="f0" src={v.mkP0} alt="" />
                      <img key="1" className="f1" src={v.mkP1} alt="" />
                      {v.mkSipping ? (
                        <Fragment key="2">
                          <img key="0" className="mk-sipcup" src={v.mkSipIcon} alt="" />
                        </Fragment>
                      ) : null}
                      {v.mkHasFx ? (
                        <Fragment key="3">
                          <img key="0" className={v.mkFxCls} src={v.mkFx} alt="" />
                        </Fragment>
                      ) : null}
                      {v.mkHasAcc ? (
                        <Fragment key="4">
                          <img key="0" className="acc" src={v.mkAcc} alt="" />
                        </Fragment>
                      ) : null}
                      {v.mkHasEmote ? (
                        <Fragment key="5">
                          <span key="0|28.195yrdv" className={v.mkEmoteCls}>
                            <i key="0" className="e1" />
                            <i key="1" className="e2" />
                            <b key="2" />
                            <u key="3" />
                          </span>
                        </Fragment>
                      ) : null}
                    </div>
                    {"\n            "}
                    <div key="13" className="mk-table">
                      {"\n              "}
                      {v.mkIsMe ? (
                        <Fragment key="1">
                          <button key="0" className="capy-btn mk-side left" type="button" onClick={v.mkToMarket}>
                            <svg key="0" width="34" height="30" viewBox="0 0 11 10" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M0 1h2v1h-2zM2 2h9v1h-9zM2 3h1v4h-1zM10 3h1v3h-1zM3 6h7v1h-7zM3 7h1v1h-1zM8 7h1v1h-1zM2 8h3v2h-3zM7 8h3v2h-3z" fill="#3b2a52" />
                              <path key="1" d="M3 3h7v3h-7z" fill="#8fd0ff" />
                              <path key="2" d="M3 9h1v1h-1zM8 9h1v1h-1z" fill="#ffffff" />
                            </svg>
                            <span key="1|17.c00h1x">
                              <Fragment key="0">{""}{$text(v.mkMarketBtn, 1)}{""}</Fragment>
                            </span>
                            <small key="2|17.n0kdff">
                              <Fragment key="0">{""}{$text(v.mkMarketSub, 1)}{""}</Fragment>
                            </small>
                          </button>
                        </Fragment>
                      ) : null}
                      {"\n              "}
                      <div key="3" className={v.mkPlatesCls}>
                        {"\n                "}
                        {v.mkHasPlates ? (
                          <Fragment key="1">
                            <Fragment key="0">
                              {$list(v.mkPlates).map((pl, $index) => (
                                <Fragment key={$index}>
                                  <button key="0" className="capy-btn mk-plate" type="button" aria-label={pl?.aria} onClick={pl?.bite} onPointerDown={pl?.drag}>
                                    <img key="0" className={pl?.cls} src={pl?.icon} alt="" />
                                    <span key="1|13.127uii2">
                                      <Fragment key="0">{""}{$text(pl?.left, 1)}{""}</Fragment>
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </Fragment>
                          </Fragment>
                        ) : null}
                        {"\n                "}
                        {v.mkNoPlates ? (
                          <Fragment key="3">
                            <div key="0" className="mk-plate empty" aria-hidden="true" />
                          </Fragment>
                        ) : null}
                        {"\n              "}
                      </div>
                      {"\n              "}
                      {v.mkIsMe ? (
                        <Fragment key="5">
                          <button key="0" className="capy-btn mk-side right" type="button" onClick={v.mkToSell}>
                            <svg key="0" width="30" height="30" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M2 0h3v1h-3zM1 1h5v1h-5zM0 2h7v3h-7zM1 5h5v1h-5zM2 6h3v1h-3z" fill="#d9a12b" />
                              <path key="1" d="M2 1h3v1h-3zM1 2h5v3h-5zM2 5h3v1h-3z" fill="#ffd86b" />
                              <path key="2" d="M3 2h1v3h-1z" fill="#d9a12b" />
                            </svg>
                            <span key="1|15.4y2qjl">
                              <Fragment key="0">{""}{$text(v.mkSellBtn, 1)}{""}</Fragment>
                            </span>
                            <small key="2|15.fymmx3">
                              <Fragment key="0">{""}{$text(v.mkSellSub, 1)}{""}</Fragment>
                            </small>
                          </button>
                        </Fragment>
                      ) : null}
                      {"\n            "}
                    </div>
                    {"\n          "}
                  </div>
                  {"\n          "}
                  {v.mkQuickOn ? (
                    <Fragment key="3">
                      <div key="0" className="mk-quick" role="group" aria-label={v.mkQuickLabel}>
                        <Fragment key="0">
                          {$list(v.mkQuick).map((qk, $index) => (
                            <Fragment key={$index}>
                              <button key="0|13.106ekx0" className="capy-btn" type="button" onClick={qk?.say}>
                                <Fragment key="0">{""}{$text(qk?.text, 1)}{""}</Fragment>
                              </button>
                            </Fragment>
                          ))}
                        </Fragment>
                      </div>
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkIsMe ? (
                    <Fragment key="5">
                      <button key="0" className="capy-btn" type="button" onClick={v.mkToDress} style={{ alignSelf: "center", display: "flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "4px 20px", background: "#ffc4dd", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                        <svg key="0" width="28" height="26" viewBox="0 0 10 9" shape-rendering="crispEdges" aria-hidden="true">
                          <path key="0" d="M1 0h3v1h-3zM6 0h3v1h-3zM0 1h10v3h-10zM2 4h6v5h-6z" fill="#3b2a52" />
                          <path key="1" d="M1 1h2v2h-2zM7 1h2v2h-2zM3 1h4v1h-4zM3 2h4v6h-4zM2 2h1v1h-1zM7 2h1v1h-1z" fill="#ff9bb8" />
                          <path key="2" d="M3 5h4v1h-4z" fill="#ffd36e" />
                        </svg>
                        <span key="1|16.hdyak2">
                          <Fragment key="0">{""}{$text(v.mkDressBtn, 1)}{""}</Fragment>
                        </span>
                      </button>
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkHasPlates ? (
                    <Fragment key="7">
                      <p key="0|16.rosg2s" style={{ margin: "0", textAlign: "center", fontSize: "22px" }}>
                        <Fragment key="0">{""}{$text(v.mkBiteHint, 1)}{""}</Fragment>
                      </p>
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkIsMe ? (
                    <Fragment key="9">
                      {"\n            "}
                      {v.mkNoPlates ? (
                        <Fragment key="1">
                          <p key="0|17.1208p5b" style={{ margin: "0", textAlign: "center", fontSize: "21px", color: "#6b4f8a" }}>
                            <Fragment key="0">{""}{$text(v.mkEmptyHint, 1)}{""}</Fragment>
                          </p>
                        </Fragment>
                      ) : null}
                      {"\n            "}
                      {v.mkHasPantry ? (
                        <Fragment key="3">
                          {"\n              "}
                          <h2 key="1|19.wnv0j1" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px" }}>
                            <Fragment key="0">{""}{$text(v.mkPantryTitle, 1)}{""}</Fragment>
                          </h2>
                          {"\n              "}
                          <div key="3" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                            {"\n                "}
                            <Fragment key="1">
                              {$list(v.mkPantry).map((pt, $index) => (
                                <Fragment key={$index}>
                                  <button key="0" className="capy-btn" type="button" onClick={pt?.serve} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", width: "112px", padding: "6px", background: "#ffffff", boxShadow: "0 4px 0 #c9b6ff", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "17px", lineHeight: "1.1" }}>
                                    <img key="0" src={pt?.icon} alt="" style={{ height: "40px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 40px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                    <span key="1|13.1gx0b2g">
                                      <Fragment key="0">{""}{$text(pt?.name, 1)}{""}</Fragment>
                                    </span>
                                    <span key="2|12.offa0h" style={{ fontWeight: "400", color: "#4f8a5e" }}>
                                      <Fragment key="0">{""}{$text(pt?.pay, 1)}{""}</Fragment>
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </Fragment>
                            {"\n              "}
                          </div>
                          {"\n            "}
                        </Fragment>
                      ) : null}
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n\n        "}
              {v.mkDress ? (
                <Fragment key="11">
                  {"\n          "}
                  <h2 key="1|18.1vt6prk" style={{ margin: "0", textAlign: "center", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px" }}>
                    <Fragment key="0">{""}{$text(v.mkDressTitle, 1)}{""}</Fragment>
                  </h2>
                  {"\n          "}
                  <div key="3" className="mk-mirror" aria-hidden="true">
                    <img key="0" src={v.mkMe0} alt="" />
                    {v.mkMeHasFx ? (
                      <Fragment key="1">
                        <img key="0" className={v.mkMeFxCls} src={v.mkMeFx} alt="" />
                      </Fragment>
                    ) : null}
                    {v.mkMeHasAcc ? (
                      <Fragment key="2">
                        <img key="0" src={v.mkMeAcc} alt="" />
                      </Fragment>
                    ) : null}
                  </div>
                  {"\n          "}
                  <h3 key="5|20.h4727f" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkEvDressTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="7" className="mk-grid">
                    <Fragment key="0">
                      {$list(v.mkEvItems).map((ei, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={ei?.cls} type="button" onClick={ei?.pick}>
                            <span key="0" className="ic">
                              <img key="0" className={ei?.icls} src={ei?.icon} alt="" style={{ height: "30px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </span>
                            <span key="1|13.147ihsi">
                              <Fragment key="0">{""}{$text(ei?.name, 1)}{""}</Fragment>
                            </span>
                            <span key="2|12.fuxo4t" className="tag">
                              <Fragment key="0">{""}{$text(ei?.tag, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <h3 key="9|18.1trgbj4" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkStyleTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="11" className="mk-grid">
                    <Fragment key="0">
                      {$list(v.mkStyles).map((hs, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={hs?.cls} type="button" onClick={hs?.pick}>
                            <span key="0" className="ic big">
                              <img key="0" src={hs?.icon} alt="" style={{ height: "52px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 52px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </span>
                            <span key="1|13.bmiuwv">
                              <Fragment key="0">{""}{$text(hs?.name, 1)}{""}</Fragment>
                            </span>
                            <span key="2|12.1m1iomy" className="tag">
                              <Fragment key="0">{""}{$text(hs?.tag, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <h3 key="13|16.1eo4dhu" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkEyeTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="15" className="mk-grid">
                    <Fragment key="0">
                      {$list(v.mkEyes).map((ey, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={ey?.cls} type="button" onClick={ey?.pick}>
                            <span key="0" className="ic big">
                              <img key="0" src={ey?.icon} alt="" style={{ height: "42px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 42px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </span>
                            <span key="1|13.1o4ha5e">
                              <Fragment key="0">{""}{$text(ey?.name, 1)}{""}</Fragment>
                            </span>
                            <span key="2|12.1y9v919" className="tag">
                              <Fragment key="0">{""}{$text(ey?.tag, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <h3 key="17|17.1emgl5f" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkHairTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="19" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <Fragment key="0">
                      {$list(v.mkHairs).map((hc, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={`capy-btn ${hc?.cls ?? ""}`} type="button" aria-label={hc?.aria} aria-pressed={hc?.pressed} onClick={hc?.pick} />
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <h3 key="21|18.fcvgrd" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkShirtTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="23" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <Fragment key="0">
                      {$list(v.mkShirts).map((sc, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={`capy-btn ${sc?.cls ?? ""}`} type="button" aria-label={sc?.aria} aria-pressed={sc?.pressed} onClick={sc?.pick} />
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <h3 key="25|18.ythwhs" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkFancyTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="27" className="mk-grid">
                    <Fragment key="0">
                      {$list(v.mkFancyList).map((fs, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={fs?.cls} type="button" onClick={fs?.pick}>
                            <span key="0" className="ic">
                              <img key="0" className={fs?.icls} src={fs?.icon} alt="" style={{ height: "26px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 26px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                            </span>
                            <span key="1|13.9dsf5p">
                              <Fragment key="0">{""}{$text(fs?.name, 1)}{""}</Fragment>
                            </span>
                            <span key="2|12.1sfjcc8" className="tag">
                              <Fragment key="0">{""}{$text(fs?.tag, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <h3 key="29|16.qftg1i" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkAccTitle, 1)}{""}</Fragment>
                  </h3>
                  {"\n          "}
                  <div key="31" className="mk-grid">
                    <Fragment key="0">
                      {$list(v.mkAccs).map((ac, $index) => (
                        <Fragment key={$index}>
                          <button key="0" className={ac?.cls} type="button" onClick={ac?.pick}>
                            <span key="0" className="ic">
                              {ac?.hasIcon ? (
                                <Fragment key="0">
                                  <img key="0" src={ac?.icon} alt="" style={{ height: "30px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                </Fragment>
                              ) : null}
                            </span>
                            <span key="1|13.1iw3le0">
                              <Fragment key="0">{""}{$text(ac?.name, 1)}{""}</Fragment>
                            </span>
                            <span key="2|12.1pi7foj" className="tag">
                              <Fragment key="0">{""}{$text(ac?.tag, 1)}{""}</Fragment>
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </Fragment>
                  </div>
                  {"\n          "}
                  <button key="33|17.e5njrq" className="capy-btn" type="button" onClick={v.mkToTable} style={{ alignSelf: "center", minHeight: "46px", padding: "2px 20px", background: "#fff8ec", boxShadow: "0 4px 0 #3b2a52", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkHomeLabel, 1)}{""}</Fragment>
                  </button>
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n\n        "}
              {v.mkMarket ? (
                <Fragment key="13">
                  {"\n          "}
                  <div key="1" className="mk-mart">
                    {"\n            "}
                    <button key="1|1.40qi" className="capy-btn mk-x" type="button" aria-label={v.mkShopCloseLabel} title={v.mkShopCloseLabel} onClick={v.mkShopClose}>
                      ✕
                    </button>
                    {"\n            "}
                    {v.mkShopDoor ? (
                      <Fragment key="3">
                        {"\n              "}
                        <button key="1|129.1il0rii" className={v.mkDoorCls} type="button" onClick={v.mkShopOpen} aria-label={v.mkDoorTap}>
                          <span key="0|16.13dluhe" className="mk-door-sign">
                            <Fragment key="0">{""}{$text(v.mkDoorSign, 1)}{""}</Fragment>
                          </span>
                          <span key="1|19.u0bbwv" className="mk-door-open">
                            <Fragment key="0">{""}{$text(v.mkDoorOpenTag, 1)}{""}</Fragment>
                          </span>
                          <span key="2|7.26bfbu" className="mk-door-glass l">
                            <i key="0" />
                          </span>
                          <span key="3|7.26bfbu" className="mk-door-glass r">
                            <i key="0" />
                          </span>
                          <span key="4|15.857uli" className="mk-door-tap">
                            <Fragment key="0">{""}{$text(v.mkDoorTap, 1)}{""}</Fragment>
                          </span>
                        </button>
                        {"\n            "}
                      </Fragment>
                    ) : null}
                    {"\n            "}
                    {v.mkShopAisle ? (
                      <Fragment key="5">
                        {"\n              "}
                        <div key="1" className={v.mkAisleCls} onPointerDown={v.mkAisleSwipe}>
                          {"\n                "}
                          <div key="1|17.q2578c" className="mk-aisle-sign">
                            <Fragment key="0">{""}{$text(v.mkAisleName, 1)}{""}</Fragment>
                          </div>
                          {v.mkPeek ? (
                            <Fragment key="2">
                              <div key="0" className="mk-peek" role="status">
                                <img key="0" src={v.mkPeekIcon} alt="" />
                                <div key="1|53.10ubz4x">
                                  <b key="0|16.4gb1mb">
                                    <Fragment key="0">{""}{$text(v.mkPeekName, 1)}{""}</Fragment>
                                  </b>
                                  <span key="1|17.1yb955x">
                                    <Fragment key="0">{""}{$text(v.mkPeekPrice, 1)}{""}</Fragment>
                                  </span>
                                </div>
                              </div>
                            </Fragment>
                          ) : null}
                          {v.mkNotCombo ? (
                            <Fragment key="3">
                              <p key="0|16.3ciwnb" className="mk-holdhint">
                                <Fragment key="0">{""}{$text(v.mkHoldHint, 1)}{""}</Fragment>
                              </p>
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          {v.mkNotCombo ? (
                            <Fragment key="5">
                              <div key="0" className="mk-shelf">
                                <Fragment key="0">
                                  {$list(v.mkAisleItems).map((it, $index) => (
                                    <Fragment key={$index}>
                                      <button key="0" className="capy-btn mk-item" type="button" aria-label={it?.aria} onClick={it?.add} onPointerDown={it?.hold}>
                                        <img key="0" src={it?.icon} alt="" />
                                        <span key="1|14.1p0g7rn" className="mk-tag">
                                          <Fragment key="0">{""}{$text(it?.price, 1)}{""}</Fragment>
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </Fragment>
                              </div>
                            </Fragment>
                          ) : null}
                          {v.mkIsCombo ? (
                            <Fragment key="6">
                              <div key="0" className="mk-combos">
                                <Fragment key="0">
                                  {$list(v.mkCombos).map((cb, $index) => (
                                    <Fragment key={$index}>
                                      <button key="0" className={cb?.cls} type="button" aria-label={cb?.aria} onClick={cb?.add}>
                                        <span key="0|14.qgpsmz" className="off">
                                          <Fragment key="0">{""}{$text(cb?.badge, 1)}{""}</Fragment>
                                        </span>
                                        <span key="1" className="ics">
                                          <img key="0" src={cb?.i1} alt="" />
                                          <img key="1" src={cb?.i2} alt="" />
                                          <img key="2" src={cb?.i3} alt="" />
                                        </span>
                                        <b key="2|13.otac09">
                                          <Fragment key="0">{""}{$text(cb?.name, 1)}{""}</Fragment>
                                        </b>
                                        <span key="3|47.19y8oa5" className="pr">
                                          <s key="0|12.1lklfuv">
                                            <Fragment key="0">{""}{$text(cb?.old, 1)}{""}</Fragment>
                                          </s>
                                          {" "}
                                          <span key="2|14.vwh46z" className="mk-tag">
                                            <Fragment key="0">{""}{$text(cb?.price, 1)}{""}</Fragment>
                                          </span>
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </Fragment>
                              </div>
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          <button key="8|1.3zdq" className="capy-btn mk-arrow l" type="button" aria-label={v.mkPrevLabel} onClick={v.mkAislePrev}>
                            ‹
                          </button>
                          {"\n                "}
                          <button key="10|1.3zdr" className="capy-btn mk-arrow r" type="button" aria-label={v.mkNextLabel} onClick={v.mkAisleNext}>
                            ›
                          </button>
                          {"\n              "}
                        </div>
                        {"\n              "}
                        <div key="3" className="mk-adots" aria-hidden="true">
                          <Fragment key="0">
                            {$list(v.mkAisleDots).map((ad, $index) => (
                              <Fragment key={$index}>
                                <span key="0" className={ad?.cls} />
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                        {"\n              "}
                        <div key="5" className="mk-cbar">
                          {"\n                "}
                          <span key="1" className="mk-phone" aria-hidden="true">
                            <img key="0" src={v.mkMe0} alt="" />
                            <b key="1|6.1yo0u7r">
                              • LIVE
                            </b>
                          </span>
                          {"\n                "}
                          <div key="3" className="mk-basket">
                            <div key="0" className="mk-basket-in">
                              <Fragment key="0">
                                {$list(v.mkCart).map((ci, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={ci?.cls} type="button" aria-label={ci?.aria} onClick={ci?.del}>
                                      <img key="0" src={ci?.icon} alt="" />
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                            <span key="1" className="mk-basket-front" aria-hidden="true" />
                          </div>
                          {"\n                "}
                          <div key="5" className="mk-cartinfo">
                            <button key="0|1.40qg" className={v.mkPayCls} type="button" aria-label={v.mkCheckoutLabel} title={v.mkCheckoutLabel} onClick={v.mkShopOk}>
                              ✓
                            </button>
                            <span key="1|20.3imffz">
                              <Fragment key="0">{"🛒 "}{$text(v.mkCartCount, 1)}{""}</Fragment>
                            </span>
                            <span key="2|18.1g04ikx">
                              <Fragment key="0">{""}{$text(v.mkTotalLabel, 1)}{""}</Fragment>
                            </span>
                          </div>
                          {"\n              "}
                        </div>
                        {"\n              "}
                        <p key="7|16.7kqo8q" className="mk-shophint">
                          <Fragment key="0">{""}{$text(v.mkShopHint, 1)}{""}</Fragment>
                        </p>
                        {"\n            "}
                      </Fragment>
                    ) : null}
                    {"\n            "}
                    {v.mkShopScan ? (
                      <Fragment key="7">
                        {"\n              "}
                        <div key="1" className="mk-register">
                          {"\n                "}
                          <div key="1" className="mk-screen">
                            {"\n                  "}
                            {v.mkScanIdle ? (
                              <Fragment key="1">
                                <b key="0|16.1j4qw7q">
                                  <Fragment key="0">{""}{$text(v.mkScanHere, 1)}{""}</Fragment>
                                </b>
                                <img key="1" className="mk-cashier" src={v.mkCashierUrl} alt="" />
                              </Fragment>
                            ) : null}
                            {"\n                  "}
                            {v.mkScanBill ? (
                              <Fragment key="3">
                                <b key="0|17.3kdmpe">
                                  <Fragment key="0">{""}{$text(v.mkBillTitle, 1)}{""}</Fragment>
                                </b>
                                <Fragment key="1">
                                  {$list(v.mkBill).map((bl, $index) => (
                                    <Fragment key={$index}>
                                      <div key="0|78.uqbk34" className={bl?.cls}>
                                        <span key="0|13.1qrxvle">
                                          <Fragment key="0">{""}{$text(bl?.name, 1)}{""}</Fragment>
                                        </span>
                                        <span key="1|12.16ysuq7" className="q">
                                          <Fragment key="0">{""}{$text(bl?.qty, 1)}{""}</Fragment>
                                        </span>
                                        <span key="2|14.64130k">
                                          <Fragment key="0">{""}{$text(bl?.price, 1)}{""}</Fragment>
                                        </span>
                                      </div>
                                    </Fragment>
                                  ))}
                                </Fragment>
                                <div key="2|60.15b2d3e" className="mk-billtotal">
                                  <span key="0|17.unb53h">
                                    <Fragment key="0">{""}{$text(v.mkTotalWord, 1)}{""}</Fragment>
                                  </span>
                                  <span key="1|17.1oh37is">
                                    <Fragment key="0">{""}{$text(v.mkBillTotal, 1)}{""}</Fragment>
                                  </span>
                                </div>
                              </Fragment>
                            ) : null}
                            {"\n                  "}
                            {v.mkThanks ? (
                              <Fragment key="5">
                                <b key="0|18.pp592z">
                                  <Fragment key="0">{""}{$text(v.mkThanksText, 1)}{""}</Fragment>
                                </b>
                                <img key="1" className="mk-cashier happy" src={v.mkCashierUrl} alt="" />
                                <span key="2|5.1h4n0pg" className="mk-hearts">
                                  ♥ ♥ ♥
                                </span>
                              </Fragment>
                            ) : null}
                            {"\n                "}
                          </div>
                          {"\n                "}
                          <div key="3|7.26bfbu" className="mk-scanner" aria-hidden="true">
                            <i key="0" />
                          </div>
                          {"\n                "}
                          <div key="5" className="mk-counter">
                            <Fragment key="0">
                              {$list(v.mkScanItems).map((si, $index) => (
                                <Fragment key={$index}>
                                  <button key="0" className="capy-btn mk-citem" type="button" aria-label={si?.aria} onClick={si?.scan} onPointerDown={si?.drag}>
                                    <img key="0" src={si?.icon} alt="" />
                                  </button>
                                </Fragment>
                              ))}
                            </Fragment>
                          </div>
                          {"\n              "}
                        </div>
                        {"\n              "}
                        <p key="3|16.1lng05h" className="mk-shophint">
                          <Fragment key="0">{""}{$text(v.mkScanHint, 1)}{""}</Fragment>
                        </p>
                        {"\n            "}
                      </Fragment>
                    ) : null}
                    {"\n          "}
                  </div>
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n\n        "}
              {v.mkSell ? (
                <Fragment key="15">
                  {"\n          "}
                  <h2 key="1|17.ff0qsf" style={{ margin: "0", textAlign: "center", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "28px" }}>
                    <Fragment key="0">{""}{$text(v.mkSellTitle, 1)}{""}</Fragment>
                  </h2>
                  {"\n          "}
                  <div key="3" style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
                    {"\n            "}
                    <button key="1" className="capy-btn" type="button" onClick={v.mkStartJelly} style={{ flex: "1 1 240px", maxWidth: "340px", minHeight: "180px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px", background: "#ffe0ee", boxShadow: "0 6px 0 #3b2a52", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                      <img key="0" src={v.mkJellyIcon} alt="" style={{ height: "64px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 64px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <span key="1|16.1dbox81">
                        <Fragment key="0">{""}{$text(v.mkJellyBtn, 1)}{""}</Fragment>
                      </span>
                      <span key="2|16.1oc8tlj" style={{ fontWeight: "400", fontSize: "19px" }}>
                        <Fragment key="0">{""}{$text(v.mkJellySub, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n            "}
                    <button key="3" className="capy-btn" type="button" onClick={v.mkStartTea} style={{ flex: "1 1 240px", maxWidth: "340px", minHeight: "180px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px", background: "#f6e7d6", boxShadow: "0 6px 0 #3b2a52", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                      <img key="0" src={v.mkTeaIcon} alt="" style={{ height: "64px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 64px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <span key="1|14.xx1zyj">
                        <Fragment key="0">{""}{$text(v.mkTeaBtn, 1)}{""}</Fragment>
                      </span>
                      <span key="2|14.18xlwc1" style={{ fontWeight: "400", fontSize: "19px" }}>
                        <Fragment key="0">{""}{$text(v.mkTeaSub, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n            "}
                    <button key="5" className="capy-btn" type="button" onClick={v.mkStartRoll} style={{ flex: "1 1 240px", maxWidth: "340px", minHeight: "180px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px", background: "#e3f4ff", boxShadow: "0 6px 0 #3b2a52", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                      <img key="0" src={v.mkRollIcon} alt="" style={{ height: "64px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 64px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <span key="1|15.16wqa4q">
                        <Fragment key="0">{""}{$text(v.mkRollBtn, 1)}{""}</Fragment>
                      </span>
                      <span key="2|15.1hxa6i8" style={{ fontWeight: "400", fontSize: "19px" }}>
                        <Fragment key="0">{""}{$text(v.mkRollSub, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n            "}
                    <button key="7" className="capy-btn" type="button" onClick={v.mkStartRamen} style={{ flex: "1 1 240px", maxWidth: "340px", minHeight: "180px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", padding: "16px", background: "#fff0d6", boxShadow: "0 6px 0 #3b2a52", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px" }}>
                      <img key="0" src={v.mkRamenIcon} alt="" style={{ height: "64px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 64px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                      <span key="1|16.yiy7no">
                        <Fragment key="0">{""}{$text(v.mkRamenBtn, 1)}{""}</Fragment>
                      </span>
                      <span key="2|16.19ji416" style={{ fontWeight: "400", fontSize: "19px" }}>
                        <Fragment key="0">{""}{$text(v.mkRamenSub, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n          "}
                  </div>
                  {"\n          "}
                  <button key="5|17.e5njrq" className="capy-btn" type="button" onClick={v.mkToTable} style={{ alignSelf: "center", minHeight: "46px", padding: "2px 20px", background: "#fff8ec", boxShadow: "0 4px 0 #3b2a52", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.mkHomeLabel, 1)}{""}</Fragment>
                  </button>
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n\n        "}
              {v.mkJelly ? (
                <Fragment key="17">
                  {"\n          "}
                  {v.mkJLive ? (
                    <Fragment key="1">
                      {"\n            "}
                      <div key="1" className="mk-scene">
                        {"\n              "}
                        <div key="1" className="mk-wall" aria-hidden="true" />
                        {v.mkHasDeco ? (
                          <Fragment key="2">
                            <div key="0" className="mk-deco" aria-hidden="true">
                              <Fragment key="0">
                                {$list(v.mkDeco).map((dc, $index) => (
                                  <Fragment key={$index}>
                                    <img key="0" className={dc?.cls} src={dc?.src} alt="" />
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkLive ? (
                          <Fragment key="4">
                            <div key="0" className="mk-livehead">
                              <span key="0" className="mk-liveav">
                                <img key="0" src={v.mkMe0} alt="" />
                              </span>
                              <span key="1|17.1uezlmn" className="mk-livet">
                                <Fragment key="0">{""}{$text(v.mkLiveTitle, 1)}{""}</Fragment>
                              </span>
                              <span key="2|6.1yo0u7r" className="mk-livebadge">
                                • LIVE
                              </span>
                              <span key="3|18.nwaicw" className="mk-eye">
                                <Fragment key="0">{"👁 "}{$text(v.mkViewers, 1)}{""}</Fragment>
                              </span>
                            </div>
                            {"\n              "}
                            <div key="2" className="mk-chatbox" role="log" aria-live="polite">
                              <Fragment key="0">
                                {$list(v.mkChat).map((ch, $index) => (
                                  <Fragment key={$index}>
                                    <div key="0|34.1sn8a90" className={ch?.cls}>
                                      <b key="0|13.5n8cwf">
                                        <Fragment key="0">{""}{$text(ch?.name, 1)}{""}</Fragment>
                                      </b>
                                      <Fragment key="1">{" "}{$text(ch?.text, 1)}{""}</Fragment>
                                    </div>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                            {"\n              "}
                            <div key="4" className="mk-emos" aria-hidden="true">
                              <Fragment key="0">
                                {$list(v.mkFx).map((fx, $index) => (
                                  <Fragment key={$index}>
                                    <span key="0|11.bjyb70" className={fx?.cls}>
                                      <Fragment key="0">{""}{$text(fx?.ch, 1)}{""}</Fragment>
                                    </span>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                            {"\n              "}
                            {v.mkGift ? (
                              <Fragment key="6">
                                <div key="0" className="mk-gift">
                                  <span key="0|19.1ner9rt">
                                    <Fragment key="0">{"🎁 "}{$text(v.mkGiftText, 1)}{""}</Fragment>
                                  </span>
                                  <b key="1|15.13ls56h">
                                    <Fragment key="0">{""}{$text(v.mkGiftAmt, 1)}{""}</Fragment>
                                  </b>
                                  <button key="2|15.14dw9az" className="capy-btn" type="button" onClick={v.mkGiftTake}>
                                    <Fragment key="0">{""}{$text(v.mkGiftBtn, 1)}{""}</Fragment>
                                  </button>
                                </div>
                              </Fragment>
                            ) : null}
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        <div key="6" className="mk-person" aria-hidden="true">
                          <img key="0" className="f0" src={v.mkMe0} alt="" />
                        </div>
                        {"\n              "}
                        <div key="8" className="mk-table">
                          <div key="0" className="mk-plates">
                            <div key="0" className="mk-plate empty" aria-hidden="true" />
                          </div>
                        </div>
                        {"\n              "}
                        {v.mkJReq ? (
                          <Fragment key="10">
                            <div key="0" className="mk-req" role="dialog" aria-label={v.mkReqTitle}>
                              {"\n                "}
                              <b key="1|16.18ril93" className="mk-reqt">
                                <Fragment key="0">{""}{$text(v.mkReqTitle, 1)}{""}</Fragment>
                              </b>
                              {"\n                "}
                              <div key="3" className="mk-reqrow">
                                <img key="0" src={v.mkReqImg} alt="" style={{ height: "72px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 72px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                <div key="1">
                                  <b key="0|15.1twrz12">
                                    <Fragment key="0">{""}{$text(v.mkReqName, 1)}{""}</Fragment>
                                  </b>
                                  <p key="1|15.1ita3bu">
                                    <Fragment key="0">{""}{$text(v.mkReqText, 1)}{""}</Fragment>
                                  </p>
                                  <p key="2|17.3e96i" className="rw">
                                    <Fragment key="0">{""}{$text(v.mkReqReward, 1)}{""}</Fragment>
                                  </p>
                                </div>
                              </div>
                              {"\n                "}
                              <button key="5|18.1rs03e7" className="capy-btn" type="button" onClick={v.mkReqOk} style={{ alignSelf: "center", minHeight: "48px", padding: "4px 26px", background: "#4fae66", color: "#ffffff", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #2f6e3e", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                                <Fragment key="0">{""}{$text(v.mkReqOkLabel, 1)}{""}</Fragment>
                              </button>
                              {"\n              "}
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n            "}
                      </div>
                      {"\n            "}
                      <div key="3" className="mk-lvbox">
                        <b key="0|15.6v6je9">
                          <Fragment key="0">{""}{$text(v.mkLvTitle, 1)}{""}</Fragment>
                        </b>
                        <span key="1|13.1bi8t1o" className="mk-bar">
                          <span key="0" className={v.mkLvBarCls} />
                        </span>
                        <span key="2|14.1ukv6wk">
                          <Fragment key="0">{""}{$text(v.mkLvText, 1)}{""}</Fragment>
                        </span>
                        <span key="3|15.fqtcpk">
                          <Fragment key="0">{""}{$text(v.mkLvCount, 1)}{""}</Fragment>
                        </span>
                        {v.mkLvHasNext ? (
                          <Fragment key="4">
                            <span key="0|14.9gjei6" className="nx">
                              <Fragment key="0">{""}{$text(v.mkLvNext, 1)}{""}</Fragment>
                            </span>
                          </Fragment>
                        ) : null}
                      </div>
                      {"\n            "}
                      <div key="5" style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                        {"\n              "}
                        <button key="1|18.cz7fga" className="capy-btn" type="button" onClick={v.mkJQuit} style={{ minHeight: "52px", padding: "4px 18px", background: "#fff8ec", boxShadow: "0 4px 0 #c9b6ff", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                          <Fragment key="0">{""}{$text(v.mkJQuitLabel, 1)}{""}</Fragment>
                        </button>
                        {"\n              "}
                        <button key="3|16.8ugbfx" className="capy-btn mk-bigbtn" type="button" onClick={v.mkJGo}>
                          <Fragment key="0">{""}{$text(v.mkJGoLabel, 1)}{""}</Fragment>
                        </button>
                        {"\n            "}
                      </div>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkJKitchen ? (
                    <Fragment key="3">
                      {"\n            "}
                      <div key="1" className="mk-kitchen">
                        {"\n              "}
                        <div key="1" className="mk-dots" aria-hidden="true">
                          <Fragment key="0">
                            {$list(v.mkJDots).map((dt, $index) => (
                              <Fragment key={$index}>
                                <span key="0" className={dt?.cls} />
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                        {"\n              "}
                        <div key="3" className="mk-reqmini">
                          <img key="0" src={v.mkReqMini} alt="" style={{ height: "40px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 40px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          <span key="1|32.13ip0yt">
                            <Fragment key="0">{""}{$text(v.mkReqName, 1)}{": "}{$text(v.mkReqText, 3)}{""}</Fragment>
                          </span>
                        </div>
                        {"\n              "}
                        <p key="5|15.eczqex" className="mk-prompt" role="status">
                          <Fragment key="0">{""}{$text(v.mkJPrompt, 1)}{""}</Fragment>
                        </p>
                        {"\n              "}
                        {v.mkJMold ? (
                          <Fragment key="7">
                            <div key="0" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkJMolds).map((jm, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={jm?.cls} type="button" onClick={jm?.pick}>
                                      <img key="0" src={jm?.icon} alt="" style={{ height: "56px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 56px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.x1b9rv">
                                        <Fragment key="0">{""}{$text(jm?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.dhmf3q">
                                        <Fragment key="0">{""}{$text(jm?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                            {v.mkJMoldCanOk ? (
                              <Fragment key="1">
                                <button key="0" className="capy-btn mk-ok mk-okin" type="button" aria-label="OK" title="OK" onClick={v.mkJMoldOk}>
                                  <svg key="0" width="30" height="26" viewBox="0 0 8 7" shape-rendering="crispEdges" aria-hidden="true">
                                    <path key="0" d="M7 0h1v2h-1zM6 2h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM2 4h1v1h-1zM1 3h1v1h-1zM0 2h1v1h-1zM2 5h1v1h-1zM3 6h1v1h-1z" fill="#ffffff" />
                                  </svg>
                                </button>
                              </Fragment>
                            ) : null}
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkJPour ? (
                          <Fragment key="9">
                            {"\n                "}
                            <div key="1" className="mk-stage">
                              {"\n                  "}
                              {v.mkJPouring ? (
                                <Fragment key="1">
                                  <img key="0" className="mk-pourbtl" src={v.mkJBottleNow} alt="" />
                                  <span key="1" className={v.mkJStreamCls} />
                                </Fragment>
                              ) : null}
                              {"\n                  "}
                              <img key="3" className="mk-bigmold" src={v.mkJMoldImg} alt="" />
                              {"\n                  "}
                              {v.mkJHasJelly ? (
                                <Fragment key="5">
                                  <img key="0" className={v.mkJFillCls} src={v.mkJJelly} alt="" />
                                </Fragment>
                              ) : null}
                              {"\n                  "}
                              {v.mkJCanOk ? (
                                <Fragment key="7">
                                  <button key="0" className="capy-btn mk-ok" type="button" aria-label="OK" onClick={v.mkJPourOk}>
                                    <svg key="0" width="30" height="26" viewBox="0 0 8 7" shape-rendering="crispEdges" aria-hidden="true">
                                      <path key="0" d="M7 0h1v2h-1zM6 2h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM2 4h1v1h-1zM1 3h1v1h-1zM0 2h1v1h-1zM2 5h1v1h-1zM3 6h1v1h-1z" fill="#ffffff" />
                                    </svg>
                                  </button>
                                </Fragment>
                              ) : null}
                              {"\n                "}
                            </div>
                            {"\n                "}
                            <div key="3" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkJBottles).map((jb, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={jb?.cls} type="button" onClick={jb?.pick}>
                                      <img key="0" src={jb?.icon} alt="" style={{ height: "50px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 50px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.wnuv5c">
                                        <Fragment key="0">{""}{$text(jb?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.2pruq3">
                                        <Fragment key="0">{""}{$text(jb?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                            {"\n              "}
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkJCool ? (
                          <Fragment key="11">
                            {"\n                "}
                            <div key="1|13.1bi8t1o" className="mk-bar">
                              <span key="0" className={v.mkJCoolW} />
                            </div>
                            {"\n                "}
                            <div key="3" className="mk-stage cold">
                              <img key="0" className="mk-bigj" src={v.mkJJelly} alt="" />
                              <span key="1" className={v.mkJFrostCls} aria-hidden="true" />
                              <span key="2|5.1li8k1e" className="mk-snow" aria-hidden="true">
                                ❄ ❅ ❄
                              </span>
                            </div>
                            {"\n                "}
                            <button key="5|17.956soc" className="capy-btn mk-bigbtn cold" type="button" onClick={v.mkJFan}>
                              <Fragment key="0">{""}{$text(v.mkJFanLabel, 1)}{""}</Fragment>
                            </button>
                            {"\n              "}
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkJFlip ? (
                          <Fragment key="13">
                            {"\n                "}
                            <div key="1" className="mk-stage flip">
                              <button key="0" className={v.mkJFlipCls} type="button" aria-label={v.mkJFlipAria} onClick={v.mkJFlipFn}>
                                <img key="0" src={v.mkJJelly} alt="" />
                              </button>
                              <span key="1" className="mk-bigplate" aria-hidden="true" />
                            </div>
                            {"\n              "}
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkJTop ? (
                          <Fragment key="15">
                            {"\n                "}
                            <div key="1" className="mk-stage">
                              <span key="0" className="mk-bigplate under" aria-hidden="true" />
                              <img key="1" className="mk-bigj onplate" src={v.mkJTopImg} alt="" />
                              <button key="2" className="capy-btn mk-ok" type="button" aria-label="OK" onClick={v.mkJTopOk}>
                                <svg key="0" width="30" height="26" viewBox="0 0 8 7" shape-rendering="crispEdges" aria-hidden="true">
                                  <path key="0" d="M7 0h1v2h-1zM6 2h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM2 4h1v1h-1zM1 3h1v1h-1zM0 2h1v1h-1zM2 5h1v1h-1zM3 6h1v1h-1z" fill="#ffffff" />
                                </svg>
                              </button>
                            </div>
                            {"\n                "}
                            <div key="3" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkJTops).map((jt, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={jt?.cls} type="button" onClick={jt?.pick}>
                                      <img key="0" src={jt?.icon} alt="" style={{ height: "36px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 36px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.1a6szsy">
                                        <Fragment key="0">{""}{$text(jt?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.1a6am8t">
                                        <Fragment key="0">{""}{$text(jt?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                            {"\n              "}
                          </Fragment>
                        ) : null}
                        {"\n            "}
                      </div>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkJRate ? (
                    <Fragment key="5">
                      {"\n            "}
                      <div key="1" className={v.mkJRateCls}>
                        <b key="0|18.ib51wl" className="mk-ratet">
                          <Fragment key="0">{""}{$text(v.mkJRateTitle, 1)}{""}</Fragment>
                        </b>
                        <span key="1" className="mk-bigplate under" aria-hidden="true" />
                        <img key="2" className="mk-bigj onplate" src={v.mkJTopImg} alt="" />
                        <p key="3|17.lq3h48">
                          <Fragment key="0">{""}{$text(v.mkJRateText, 1)}{""}</Fragment>
                        </p>
                        {v.mkJHasXp ? (
                          <Fragment key="4">
                            <span key="0|15.1owurlq" className="mk-xp">
                              <Fragment key="0">{""}{$text(v.mkJXpGain, 1)}{""}</Fragment>
                            </span>
                          </Fragment>
                        ) : null}
                        {v.mkJLvUp ? (
                          <Fragment key="5">
                            <div key="0" className="mk-lvup" role="status">
                              <img key="0" src={v.mkJLvUpImg} alt="" />
                              <span key="1|17.13lwlk3">
                                <Fragment key="0">{""}{$text(v.mkJLvUpText, 1)}{""}</Fragment>
                              </span>
                            </div>
                          </Fragment>
                        ) : null}
                        <div key="6" className="mk-lvbox">
                          <b key="0|15.6v6je9">
                            <Fragment key="0">{""}{$text(v.mkLvTitle, 1)}{""}</Fragment>
                          </b>
                          <span key="1|13.1bi8t1o" className="mk-bar">
                            <span key="0" className={v.mkLvBarCls} />
                          </span>
                          <span key="2|14.1ukv6wk">
                            <Fragment key="0">{""}{$text(v.mkLvText, 1)}{""}</Fragment>
                          </span>
                          <span key="3|15.fqtcpk">
                            <Fragment key="0">{""}{$text(v.mkLvCount, 1)}{""}</Fragment>
                          </span>
                          {v.mkLvHasNext ? (
                            <Fragment key="4">
                              <span key="0|14.9gjei6" className="nx">
                                <Fragment key="0">{""}{$text(v.mkLvNext, 1)}{""}</Fragment>
                              </span>
                            </Fragment>
                          ) : null}
                        </div>
                        {"\n              "}
                        <button key="8|19.1xbj1ek" className="capy-btn mk-bigbtn" type="button" onClick={v.mkJServe}>
                          <Fragment key="0">{""}{$text(v.mkJServeLabel, 1)}{""}</Fragment>
                        </button>
                      </div>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n\n        "}
              {v.mkTea ? (
                <Fragment key="19">
                  {"\n          "}
                  <div key="1" className="mk-torder">
                    <img key="0" className="cust" src={v.mkTeaCust} alt="" />
                    <div key="1" className="mk-bubble">
                      <b key="0|20.k3wk4x">
                        <Fragment key="0">{""}{$text(v.mkT2OrderTitle, 1)}{""}</Fragment>
                      </b>
                      <div key="1" className="mk-torow">
                        <img key="0" src={v.mkT2OrderImg} alt="" />
                        <span key="1|15.g0sbhr">
                          <Fragment key="0">{""}{$text(v.mkT2Order, 1)}{""}</Fragment>
                        </span>
                      </div>
                    </div>
                  </div>
                  {"\n          "}
                  {v.mkT2Work ? (
                    <Fragment key="3">
                      {"\n            "}
                      <div key="1" className="mk-kitchen mk-teabar">
                        {"\n              "}
                        <div key="1" className="mk-dots" aria-hidden="true">
                          <Fragment key="0">
                            {$list(v.mkT2Dots).map((dt, $index) => (
                              <Fragment key={$index}>
                                <span key="0" className={dt?.cls} />
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                        {"\n              "}
                        <p key="3|16.jtytxx" className="mk-prompt" role="status">
                          <Fragment key="0">{""}{$text(v.mkT2Prompt, 1)}{""}</Fragment>
                        </p>
                        {"\n              "}
                        <div key="5" className="mk-tstage">
                          {"\n                "}
                          {v.mkT2SScoop ? (
                            <Fragment key="1">
                              <span key="0|2.4lytj" className={v.mkT2LadleCls} aria-hidden="true">
                                🥄
                              </span>
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          {v.mkT2HasCup ? (
                            <Fragment key="3">
                              <img key="0" className={v.mkT2CupCls} src={v.mkT2Cup} alt="" />
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          {v.mkT2CanTopOk ? (
                            <Fragment key="5">
                              <button key="0" className="capy-btn mk-ok" type="button" aria-label="OK" title="OK" onClick={v.mkT2TopOk}>
                                <svg key="0" width="30" height="26" viewBox="0 0 8 7" shape-rendering="crispEdges" aria-hidden="true">
                                  <path key="0" d="M7 0h1v2h-1zM6 2h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM2 4h1v1h-1zM1 3h1v1h-1zM0 2h1v1h-1zM2 5h1v1h-1zM3 6h1v1h-1z" fill="#ffffff" />
                                </svg>
                              </button>
                            </Fragment>
                          ) : null}
                          {"\n                "}
                          {v.mkT2SCup ? (
                            <Fragment key="7">
                              <button key="0" className="capy-btn mk-cupstack" type="button" onClick={v.mkT2CupFn} aria-label={v.mkT2CupLabel}>
                                <img key="0" src={v.mkT2EmptyCup} alt="" />
                                <img key="1" src={v.mkT2EmptyCup} alt="" />
                                <img key="2" src={v.mkT2EmptyCup} alt="" />
                                <span key="3|18.1c4n2fv">
                                  <Fragment key="0">{""}{$text(v.mkT2CupLabel, 1)}{""}</Fragment>
                                </span>
                              </button>
                            </Fragment>
                          ) : null}
                          {"\n              "}
                        </div>
                        {"\n              "}
                        {v.mkT2STea ? (
                          <Fragment key="7">
                            <div key="0" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkT2Bases).map((tb, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={tb?.cls} type="button" onClick={tb?.pick}>
                                      <img key="0" src={tb?.icon} alt="" style={{ height: "44px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 44px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.17vj1x6">
                                        <Fragment key="0">{""}{$text(tb?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.15ssm6t">
                                        <Fragment key="0">{""}{$text(tb?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkT2SScoop ? (
                          <Fragment key="9">
                            <button key="0|20.1c7t4pj" className="capy-btn mk-bigbtn cold" type="button" onClick={v.mkT2Scoop}>
                              <Fragment key="0">{""}{$text(v.mkT2ScoopLabel, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkT2SBot ? (
                          <Fragment key="11">
                            <div key="0" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkT2Bots).map((tp, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={tp?.cls} type="button" onClick={tp?.pick}>
                                      <img key="0" src={tp?.icon} alt="" style={{ height: "30px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 30px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.1y6ihzc">
                                        <Fragment key="0">{""}{$text(tp?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.1050yhv">
                                        <Fragment key="0">{""}{$text(tp?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkT2SIce ? (
                          <Fragment key="13">
                            <button key="0|18.10hxvt0" className="capy-btn mk-bigbtn cold" type="button" onClick={v.mkT2Ice}>
                              <Fragment key="0">{""}{$text(v.mkT2IceLabel, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkT2STop ? (
                          <Fragment key="15">
                            <div key="0" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkT2Tops).map((tu, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={tu?.cls} type="button" onClick={tu?.pick}>
                                      <img key="0" src={tu?.icon} alt="" style={{ height: "26px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 26px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.iowtql">
                                        <Fragment key="0">{""}{$text(tu?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.8qzx1k">
                                        <Fragment key="0">{""}{$text(tu?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                              <button key="1|47.jq30di" className={v.mkT2NoTopCls} type="button" onClick={v.mkT2NoTop}>
                                <span key="0|1.40qi" style={{ fontSize: "26px" }}>
                                  ✕
                                </span>
                                <span key="1|20.peh26b">
                                  <Fragment key="0">{""}{$text(v.mkT2NoTopLabel, 1)}{""}</Fragment>
                                </span>
                              </button>
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkT2SLid ? (
                          <Fragment key="17">
                            <button key="0|18.1evu3t8" className="capy-btn mk-bigbtn" type="button" onClick={v.mkT2Lid}>
                              <Fragment key="0">{""}{$text(v.mkT2LidLabel, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkT2SStraw ? (
                          <Fragment key="19">
                            <button key="0|20.wf68as" className="capy-btn mk-bigbtn" type="button" onClick={v.mkT2Straw}>
                              <Fragment key="0">{""}{$text(v.mkT2StrawLabel, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n            "}
                      </div>
                      {"\n            "}
                      <button key="3|19.to05jq" className="capy-btn mk-tquit" type="button" onClick={v.mkT2Quit}>
                        <Fragment key="0">{""}{$text(v.mkT2QuitLabel, 1)}{""}</Fragment>
                      </button>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkT2Done ? (
                    <Fragment key="5">
                      {"\n            "}
                      <div key="1" className={v.mkT2RateCls}>
                        <b key="0|19.yzxs01" className="mk-ratet">
                          <Fragment key="0">{""}{$text(v.mkT2RateTitle, 1)}{""}</Fragment>
                        </b>
                        <img key="1" className="mk-bigcup done" src={v.mkT2Cup} alt="" />
                        <p key="2|18.dmckxw">
                          <Fragment key="0">{""}{$text(v.mkT2RateText, 1)}{""}</Fragment>
                        </p>
                        {v.mkT2HasXp ? (
                          <Fragment key="3">
                            <span key="0|12.11rswfv" className="mk-xp">
                              <Fragment key="0">{""}{$text(v.mkT2Xp, 1)}{""}</Fragment>
                            </span>
                          </Fragment>
                        ) : null}
                        {v.mkT2LvUp ? (
                          <Fragment key="4">
                            <div key="0" className="mk-lvup" role="status">
                              <img key="0" src={v.mkT2LvUpImg} alt="" />
                              <span key="1|18.vi5pdr">
                                <Fragment key="0">{""}{$text(v.mkT2LvUpText, 1)}{""}</Fragment>
                              </span>
                            </div>
                          </Fragment>
                        ) : null}
                        <div key="5" className="mk-lvbox">
                          <b key="0|17.1qvb2t3">
                            <Fragment key="0">{""}{$text(v.mkT2LvTitle, 1)}{""}</Fragment>
                          </b>
                          <span key="1|13.1bi8t1o" className="mk-bar">
                            <span key="0" className={v.mkT2LvBar} />
                          </span>
                          <span key="2|16.1w9yloa">
                            <Fragment key="0">{""}{$text(v.mkT2LvText, 1)}{""}</Fragment>
                          </span>
                          {v.mkT2LvHasNext ? (
                            <Fragment key="3">
                              <span key="0|16.b5mt9w" className="nx">
                                <Fragment key="0">{""}{$text(v.mkT2LvNext, 1)}{""}</Fragment>
                              </span>
                            </Fragment>
                          ) : null}
                        </div>
                        {"\n              "}
                        <button key="7|20.1fsyirc" className="capy-btn mk-bigbtn" type="button" onClick={v.mkT2Serve}>
                          <Fragment key="0">{""}{$text(v.mkT2ServeLabel, 1)}{""}</Fragment>
                        </button>
                      </div>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n        "}
              {v.mkWork ? (
                <Fragment key="21">
                  {"\n          "}
                  <div key="1" className="mk-torder">
                    <img key="0" className="cust" src={v.mkWCust} alt="" />
                    <div key="1" className="mk-bubble">
                      <b key="0|19.12929vm">
                        <Fragment key="0">{""}{$text(v.mkWOrderTitle, 1)}{""}</Fragment>
                      </b>
                      <div key="1" className="mk-torow">
                        <img key="0" src={v.mkWOrderImg} alt="" />
                        <span key="1|14.1vyfrxc">
                          <Fragment key="0">{""}{$text(v.mkWOrder, 1)}{""}</Fragment>
                        </span>
                      </div>
                    </div>
                  </div>
                  {"\n          "}
                  {v.mkWCooking ? (
                    <Fragment key="3">
                      {"\n            "}
                      <div key="1" className={v.mkWKitCls}>
                        {"\n              "}
                        <div key="1" className="mk-dots" aria-hidden="true">
                          <Fragment key="0">
                            {$list(v.mkWDots).map((dt, $index) => (
                              <Fragment key={$index}>
                                <span key="0" className={dt?.cls} />
                              </Fragment>
                            ))}
                          </Fragment>
                        </div>
                        {"\n              "}
                        <p key="3|15.sxrkti" className="mk-prompt" role="status">
                          <Fragment key="0">{""}{$text(v.mkWPrompt, 1)}{""}</Fragment>
                        </p>
                        {"\n              "}
                        <div key="5" className="mk-tstage">
                          <img key="0" className={v.mkWImgCls} src={v.mkWImg} alt="" />
                          {v.mkWCanOk ? (
                            <Fragment key="1">
                              <button key="0" className="capy-btn mk-ok" type="button" aria-label="OK" title="OK" onClick={v.mkWOk}>
                                <svg key="0" width="30" height="26" viewBox="0 0 8 7" shape-rendering="crispEdges" aria-hidden="true">
                                  <path key="0" d="M7 0h1v2h-1zM6 2h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM2 4h1v1h-1zM1 3h1v1h-1zM0 2h1v1h-1zM2 5h1v1h-1zM3 6h1v1h-1z" fill="#ffffff" />
                                </svg>
                              </button>
                            </Fragment>
                          ) : null}
                        </div>
                        {"\n              "}
                        {v.mkWHasBar ? (
                          <Fragment key="7">
                            <div key="0|26.1oiuqnn" className="mk-tbar" aria-hidden="true">
                              <span key="0" className="zone" />
                              <span key="1" className={v.mkWBarCls} />
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkWHasChoices ? (
                          <Fragment key="9">
                            <div key="0" className="mk-row">
                              <Fragment key="0">
                                {$list(v.mkWChoices).map((wc, $index) => (
                                  <Fragment key={$index}>
                                    <button key="0" className={wc?.cls} type="button" onClick={wc?.pick}>
                                      <img key="0" src={wc?.icon} alt="" style={{ height: "34px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 34px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      <span key="1|13.8j2cpq">
                                        <Fragment key="0">{""}{$text(wc?.name, 1)}{""}</Fragment>
                                      </span>
                                      <small key="2|12.1q948xl">
                                        <Fragment key="0">{""}{$text(wc?.tag, 1)}{""}</Fragment>
                                      </small>
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            </div>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkWCanOk ? (
                          <Fragment key="11">
                            <button key="0|16.ef5vem" className="capy-btn mk-bigbtn mk-okbig" type="button" onClick={v.mkWOk}>
                              <Fragment key="0">{""}{$text(v.mkWOkLabel, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n              "}
                        {v.mkWHasAct ? (
                          <Fragment key="13">
                            <button key="0|17.1issu58" className="capy-btn mk-bigbtn" type="button" onClick={v.mkWAct}>
                              <Fragment key="0">{""}{$text(v.mkWActLabel, 1)}{""}</Fragment>
                            </button>
                          </Fragment>
                        ) : null}
                        {"\n            "}
                      </div>
                      {"\n            "}
                      <button key="3|18.f5dnd3" className="capy-btn mk-tquit" type="button" onClick={v.mkWQuit}>
                        <Fragment key="0">{""}{$text(v.mkWQuitLabel, 1)}{""}</Fragment>
                      </button>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                  {v.mkWRate ? (
                    <Fragment key="5">
                      {"\n            "}
                      <div key="1" className={v.mkWRateCls}>
                        <b key="0|18.khb9te" className="mk-ratet">
                          <Fragment key="0">{""}{$text(v.mkWRateTitle, 1)}{""}</Fragment>
                        </b>
                        <img key="1" className="mk-bigcup done" src={v.mkWImg} alt="" />
                        <p key="2|17.1k89zrp">
                          <Fragment key="0">{""}{$text(v.mkWRateText, 1)}{""}</Fragment>
                        </p>
                        {v.mkWHasXp ? (
                          <Fragment key="3">
                            <span key="0|11.5zw05o" className="mk-xp">
                              <Fragment key="0">{""}{$text(v.mkWXp, 1)}{""}</Fragment>
                            </span>
                          </Fragment>
                        ) : null}
                        {v.mkWLvUp ? (
                          <Fragment key="4">
                            <div key="0|30.1rwsjef" className="mk-lvup" role="status">
                              <span key="0|17.32z28g">
                                <Fragment key="0">{""}{$text(v.mkWLvUpText, 1)}{""}</Fragment>
                              </span>
                            </div>
                          </Fragment>
                        ) : null}
                        <div key="5|77.880tm2" className="mk-lvbox">
                          <b key="0|16.873fvs">
                            <Fragment key="0">{""}{$text(v.mkWLvTitle, 1)}{""}</Fragment>
                          </b>
                          <span key="1|13.1bi8t1o" className="mk-bar">
                            <span key="0" className={v.mkWLvBar} />
                          </span>
                          <span key="2|15.6cnakr">
                            <Fragment key="0">{""}{$text(v.mkWLvText, 1)}{""}</Fragment>
                          </span>
                        </div>
                        {"\n              "}
                        <button key="7|19.1xy48i1" className="capy-btn mk-bigbtn" type="button" onClick={v.mkWServe}>
                          <Fragment key="0">{""}{$text(v.mkWServeLabel, 1)}{""}</Fragment>
                        </button>
                      </div>
                      {"\n          "}
                    </Fragment>
                  ) : null}
                  {"\n        "}
                </Fragment>
              ) : null}
              {"\n      "}
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </Fragment>
      ) : null}
      {"\n\n  "}
      {v.isMerge ? (
        <Fragment key="13">
          {"\n    "}
          <div key="1" className={`merge-root ${v.mergeTheme ?? ""}`} style={{ position: "fixed", inset: "0", zIndex: "21", overflow: "auto", background: "#eefaf0", color: "#3b2a52", fontFamily: "'VT323', ui-monospace, monospace" }}>
            {"\n      "}
            <div key="1" style={{ maxWidth: "820px", margin: "0 auto", padding: "18px 16px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
              {"\n        "}
              <div key="1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                {"\n          "}
                <button key="1|11.1nugm7l" className="capy-btn" type="button" onClick={v.closeMerge} style={{ minHeight: "44px", padding: "2px 16px", background: "#e8deff", color: "#3b2a52", border: "3px solid #3b2a52", boxShadow: "3px 3px 0 #3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "22px" }}>
                  <Fragment key="0">{""}{$text(v.T?.k69, 1)}{""}</Fragment>
                </button>
                {"\n          "}
                <h1 key="3|11.1nuz3pl" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", lineHeight: "1" }}>
                  <Fragment key="0">{""}{$text(v.T?.k70, 1)}{""}</Fragment>
                </h1>
                {"\n          "}
                <div key="5" style={{ display: "flex", gap: "10px" }}>
                  {"\n            "}
                  <div key="1" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#e3f4ff", border: "3px solid #3b2a52", fontSize: "26px" }}>
                    <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                      <path key="0" d="M2 0h3v1h-3zM1 1h5v1h-5zM0 2h7v3h-7zM1 5h5v1h-5zM2 6h3v1h-3z" fill="#d9a12b" />
                      <path key="1" d="M2 1h3v1h-3zM1 2h5v3h-5zM2 5h3v1h-3z" fill="#ffd86b" />
                      <path key="2" d="M3 2h1v3h-1z" fill="#d9a12b" />
                      <path key="3" d="M2 2h1v1h-1z" fill="#fff6c2" />
                    </svg>
                    <span key="1|11.1nuzvfu">
                      <Fragment key="0">{""}{$text(v.T?.k71, 1)}{""}</Fragment>
                    </span>
                  </div>
                  {"\n            "}
                  <div key="3" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#fff3c4", border: "3px solid #3b2a52", fontSize: "26px" }}>
                    <svg key="0" width="22" height="22" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                      <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                      <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                      <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                      <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                    </svg>
                    <span key="1|13.7uwb8i">
                      <Fragment key="0">{""}{$text(v.xuLabel, 1)}{""}</Fragment>
                    </span>
                  </div>
                  {"\n            "}
                  {v.tokOn ? (
                    <Fragment key="5">
                      <div key="0" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#ffc4dd", border: "3px solid #3b2a52", fontSize: "26px" }}>
                        {v.hasSpr ? (
                          <Fragment key="0">
                            <img key="0" src={v.candleIcon} alt="" style={{ height: "22px", width: "auto", imageRendering: "crisp-edges" }} ref={$css("height: 22px; width: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                          </Fragment>
                        ) : null}
                        <span key="1|17.tuljw4">
                          <Fragment key="0">{""}{$text(v.candlesText, 1)}{""}</Fragment>
                        </span>
                      </div>
                    </Fragment>
                  ) : null}
                  {"\n            "}
                  {v.hasEvent ? (
                    <Fragment key="7">
                      <div key="0|17.85i3xv" className={`ev-chip ev-${v.evKey ?? ""}`} style={{ display: "flex", alignItems: "center", padding: "2px 12px", border: "3px solid #3b2a52", fontSize: "24px" }}>
                        <Fragment key="0">{""}{$text(v.evMergeHint, 1)}{""}</Fragment>
                      </div>
                    </Fragment>
                  ) : null}
                  {"\n            "}
                  <div key="9|46.f1jgx" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 12px", background: "#fff8ec", border: "3px solid #3b2a52", fontSize: "26px" }}>
                    <span key="0|5.3rrrq5" style={{ color: "#6b4f8a" }}>
                      Level
                    </span>
                    <span key="1|15.c965t7">
                      <Fragment key="0">{""}{$text(v.mLevel, 1)}{"/20"}</Fragment>
                    </span>
                  </div>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <p key="3|11.1nv0n63" style={{ margin: "0", fontSize: "21px", color: "#4d6b55" }}>
                <Fragment key="0">{""}{$text(v.T?.k72, 1)}{""}</Fragment>
              </p>
              {"\n        "}
              <div key="5" style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-start" }}>
                {"\n          "}
                <div key="1" style={{ display: "flex", flexDirection: "column", gap: "10px", flex: "none", width: "344px" }}>
                  {"\n            "}
                  <div key="1" style={{ display: "grid", gridTemplateColumns: "repeat(3, 100px)", gap: "8px", padding: "10px", background: "#c9efcf", border: "4px solid #3b2a52" }}>
                    {"\n              "}
                    <Fragment key="1">
                      {$list(v.mCells).map((c, $index) => (
                        <Fragment key={$index}>
                          {"\n                "}
                          <button key="1" className={`capy-btn ${c?.cls ?? ""}`} type="button" aria-label={c?.aria} onClick={c?.tap} style={{ width: "100px", height: "100px", padding: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", background: "#fff8ec", border: "3px solid #3b2a52", color: "#3b2a52", fontFamily: "'VT323', ui-monospace, monospace", fontSize: "18px" }}>
                            {"\n                  "}
                            {c?.filled ? (
                              <Fragment key="1">
                                {"\n                    "}
                                <span key="1" className={`m-aura ${c?.aura ?? ""}`}>
                                  <span key="0" className={c?.fx} style={{ display: "inline-flex", position: "relative" }}>
                                    <svg key="0" className={c?.hop} width={c?.size} height={c?.sizeH} viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true">
                                      <path key="0" d="M3 1h6v1h-6zM2 2h8v1h-8zM1 3h10v6h-10zM2 9h8v1h-8z" fill="#3b2a52" />
                                      <path key="1" className={c?.bcls} d="M3 2h6v1h-6zM2 3h8v5h-8zM3 8h6v1h-6z" fill={c?.color} />
                                      <path key="2" d={c?.stripes} fill={c?.sc} />
                                      <path key="3" className={c?.scls} d="M2 7h8v1h-8z" fill={c?.dark} />
                                      <path key="4" d="M4 4h1v2h-1zM7 4h1v2h-1z" fill={c?.eye} />
                                      <path key="5" d="M3 3h1v1h-1z" fill="#ffffff" />
                                    </svg>
                                    {v.wHasBody ? (
                                      <Fragment key="1">
                                        <img key="0" src={v.wBody} alt="" style={{ position: "absolute", left: "16.6%", top: "60%", width: "66.7%", height: "20%", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 16.6%; top: 60%; width: 66.7%; height: 20%; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      </Fragment>
                                    ) : null}
                                    {v.wHasFace ? (
                                      <Fragment key="2">
                                        <img key="0" src={v.wFace} alt="" style={{ position: "absolute", left: "26%", top: "56%", width: "48%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 26%; top: 56%; width: 48%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      </Fragment>
                                    ) : null}
                                    {v.wHasAura ? (
                                      <Fragment key="3">
                                        <span key="0|42.k7mpb7" className="aura-ring sm" aria-hidden="true">
                                          <i key="0" />
                                          <i key="1" />
                                          <i key="2" />
                                          <i key="3" />
                                          <i key="4" />
                                          <i key="5" />
                                        </span>
                                      </Fragment>
                                    ) : null}
                                    {v.wHasFeet ? (
                                      <Fragment key="4">
                                        <img key="0" src={v.wFeet} alt="" style={{ position: "absolute", left: "18%", bottom: "-14%", width: "64%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 18%; bottom: -14%; width: 64%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      </Fragment>
                                    ) : null}
                                    {v.wHasBag ? (
                                      <Fragment key="5">
                                        <img key="0" src={v.wBag} alt="" style={{ position: "absolute", left: "-14%", top: "30%", width: "40%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: -14%; top: 30%; width: 40%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      </Fragment>
                                    ) : null}
                                    {v.wHasHead ? (
                                      <Fragment key="6">
                                        <img key="0" src={v.wHead} alt="" style={{ position: "absolute", left: "22%", bottom: "84%", width: "56%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 22%; bottom: 84%; width: 56%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                      </Fragment>
                                    ) : null}
                                  </span>
                                </span>
                                {"\n                    "}
                                <span key="3|13.bp05i">
                                  <Fragment key="0">{""}{$text(c?.label, 1)}{""}</Fragment>
                                </span>
                                {"\n                  "}
                              </Fragment>
                            ) : null}
                            {"\n                "}
                          </button>
                          {"\n              "}
                        </Fragment>
                      ))}
                    </Fragment>
                    {"\n            "}
                  </div>
                  {"\n            "}
                  <div key="3" style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    {"\n              "}
                    <span key="1|11.1nv1ewc" className="m-buy-lbl" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                      <Fragment key="0">{""}{$text(v.T?.k73, 1)}{""}</Fragment>
                    </span>
                    {"\n              "}
                    <button key="3" className="capy-btn" type="button" onClick={v.mBuyXu} style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "48px", padding: "4px 12px", background: "#fff3c4", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                      <svg key="0" width="22" height="22" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M1 0h5v1h-5zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z" fill="#3b2a52" />
                        <path key="1" d="M2 1h3v1h-3zM1 2h5v1h-5zM2 3h3v1h-3zM3 4h1v1h-1z" fill="#8fd0ff" />
                        <path key="2" d="M2 1h1v1h-1zM1 2h1v1h-1z" fill="#e3f4ff" />
                        <path key="3" d="M4 2h2v1h-2zM4 3h1v1h-1z" fill="#4a98d6" />
                      </svg>
                      <span key="1|17.hserdr">
                        <Fragment key="0">{""}{$text(v.mBuyXuLabel, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n              "}
                    <button key="5" className="capy-btn" type="button" onClick={v.mBuy} style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "48px", padding: "4px 12px", background: "#e3f4ff", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "20px" }}>
                      <svg key="0" width="22" height="22" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d="M2 0h3v1h-3zM1 1h5v1h-5zM0 2h7v3h-7zM1 5h5v1h-5zM2 6h3v1h-3z" fill="#d9a12b" />
                        <path key="1" d="M2 1h3v1h-3zM1 2h5v3h-5zM2 5h3v1h-3z" fill="#ffd86b" />
                        <path key="2" d="M3 2h1v3h-1z" fill="#d9a12b" />
                        <path key="3" d="M2 2h1v1h-1z" fill="#fff6c2" />
                      </svg>
                      <span key="1|18.wt60gb">
                        <Fragment key="0">{""}{$text(v.mBuyGemLabel, 1)}{""}</Fragment>
                      </span>
                    </button>
                    {"\n            "}
                  </div>
                  {"\n            "}
                  <p key="5|10.bgeuix" style={{ margin: "0", minHeight: "26px", fontSize: "22px", color: "#b03a66" }}>
                    <Fragment key="0">{""}{$text(v.mMsg, 1)}{""}</Fragment>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div key="3" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px", padding: "16px", background: "#fff8ec", border: "4px solid #3b2a52", boxShadow: "6px 6px 0 #ff9bb8" }}>
                  {"\n            "}
                  <div key="1" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    {"\n              "}
                    <div key="1" className={v.mMonCls} style={{ flex: "none" }}>
                      {"\n                "}
                      <svg key="1" width="104" height="91" viewBox="0 0 16 14" shape-rendering="crispEdges" aria-hidden="true">
                        <path key="0" d={v.mShp?.o} fill="#3b2a52" />
                        <path key="1" d={v.mShp?.c} fill={v.mMonColor} />
                        <path key="2" d={v.mShp?.d} fill="#3b2a52" fill-opacity="0.22" />
                        <path key="3" d={v.mShp?.w} fill="#ffffff" />
                        <path key="4" d={v.mShp?.a} fill="#ff7aa2" />
                      </svg>
                      {"\n              "}
                    </div>
                    {"\n              "}
                    <div key="3|141.1rwbauz" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      {"\n                "}
                      <span key="1|11.1nv26ml" style={{ fontSize: "20px", color: "#6b4f8a" }}>
                        <Fragment key="0">{""}{$text(v.T?.k74, 1)}{""}</Fragment>
                      </span>
                      {"\n                "}
                      <span key="3|14.bk8a0d" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "26px", lineHeight: "1.1" }}>
                        <Fragment key="0">{""}{$text(v.mMonName, 1)}{""}</Fragment>
                      </span>
                      {"\n                "}
                      <span key="5|11.1nv2ycu" style={{ fontSize: "21px" }}>
                        <Fragment key="0">{""}{$text(v.T?.k75, 1)}{""}</Fragment>
                      </span>
                      {"\n              "}
                    </div>
                    {"\n            "}
                  </div>
                  {"\n            "}
                  <div key="3|11.1nv3q33" style={{ padding: "8px 12px", background: "#eefaf0", border: "3px solid #3b2a52", fontSize: "21px" }}>
                    <Fragment key="0">{""}{$text(v.T?.k76, 1)}{""}</Fragment>
                  </div>
                  {"\n\n            "}
                  {v.mShowArena ? (
                    <Fragment key="5">
                      {"\n      "}
                      <div key="1" style={{ position: "fixed", inset: "0", zIndex: "22", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", boxSizing: "border-box", background: "rgba(59, 42, 82, 0.5)" }}>
                        {"\n        "}
                        <div key="1" style={{ position: "relative", width: "100%", maxWidth: "840px", height: "440px", overflow: "hidden", background: "#d9f1ff", border: "4px solid #3b2a52", boxShadow: "8px 8px 0 #ff9bb8", fontFamily: "'VT323', ui-monospace, monospace", color: "#3b2a52" }}>
                          {"\n          "}
                          <div key="1" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "0", height: "120px", background: "#ecf8ff" }} />
                          {"\n          "}
                          <div key="3" aria-hidden="true" style={{ position: "absolute", left: "8%", top: "70px", width: "90px", height: "26px", background: "#ffffff", borderRadius: "13px" }} />
                          {"\n          "}
                          <div key="5" aria-hidden="true" style={{ position: "absolute", right: "22%", top: "46px", width: "120px", height: "30px", background: "#ffffff", borderRadius: "15px" }} />
                          {"\n          "}
                          <div key="7" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "96px", background: "#a6e8b0", borderTop: "8px solid #5cbf74" }} />
                          {"\n          "}
                          <div key="9" style={{ position: "absolute", top: "12px", left: "16px", right: "16px", display: "flex", justifyContent: "space-between", gap: "16px" }}>
                            {"\n            "}
                            <div key="1" style={{ flex: "1 1 0", maxWidth: "300px", padding: "6px 10px", background: "#fff8ec", border: "3px solid #3b2a52" }}>
                              {"\n              "}
                              <div key="1|53.1itgnft" style={{ display: "flex", justifyContent: "space-between", fontSize: "21px" }}>
                                <span key="0|11.1nv4htc">
                                  <Fragment key="0">{""}{$text(v.T?.k77, 1)}{""}</Fragment>
                                </span>
                                <span key="1|16.ciga5s">
                                  <Fragment key="0">{""}{$text(v.mBTeamText, 1)}{""}</Fragment>
                                </span>
                              </div>
                              {"\n              "}
                              <progress key="3" className="m-bar" max={v.mBTeamMax} value={$or(v.mBTeam, "")} />
                              {"\n            "}
                            </div>
                            {"\n            "}
                            <div key="3" style={{ flex: "1 1 0", maxWidth: "300px", padding: "6px 10px", background: "#fff8ec", border: "3px solid #3b2a52" }}>
                              {"\n              "}
                              <div key="1|56.1a1h6ej" style={{ display: "flex", justifyContent: "space-between", fontSize: "21px" }}>
                                <span key="0|15.jb0wof">
                                  <Fragment key="0">{""}{$text(v.mBMonName, 1)}{""}</Fragment>
                                </span>
                                <span key="1|15.87j0z7">
                                  <Fragment key="0">{""}{$text(v.mBMonText, 1)}{""}</Fragment>
                                </span>
                              </div>
                              {"\n              "}
                              <progress key="3" className="m-bar m-enemy" max={v.mBMonMax} value={$or(v.mBMon, "")} />
                              {"\n            "}
                            </div>
                            {"\n          "}
                          </div>
                          {"\n          "}
                          <div key="11" style={{ position: "absolute", left: "34px", bottom: "84px", display: "grid", gridTemplateColumns: "repeat(3, 72px)", gap: "4px 8px", alignItems: "end", justifyItems: "center" }}>
                            {"\n            "}
                            <Fragment key="1">
                              {$list(v.mArenaUnits).map((u, $index) => (
                                <Fragment key={$index}>
                                  {"\n              "}
                                  <div key="1" className={u?.cls}>
                                    <span key="0" className={`m-aura ${u?.aura ?? ""}`}>
                                      <span key="0" className={u?.fx} style={{ display: "inline-flex", position: "relative" }}>
                                        <svg key="0" width={u?.w} height={u?.h} viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true">
                                          <path key="0" d="M3 1h6v1h-6zM2 2h8v1h-8zM1 3h10v6h-10zM2 9h8v1h-8z" fill="#3b2a52" />
                                          <path key="1" className={u?.bcls} d="M3 2h6v1h-6zM2 3h8v5h-8zM3 8h6v1h-6z" fill={u?.color} />
                                          <path key="2" d={u?.stripes} fill={u?.sc} />
                                          <path key="3" className={u?.scls} d="M2 7h8v1h-8z" fill={u?.dark} />
                                          <path key="4" d="M7 4h1v2h-1zM9 4h1v2h-1z" fill={u?.eye} />
                                          <path key="5" d="M6 3h1v1h-1z" fill="#ffffff" />
                                        </svg>
                                        {v.wHasBody ? (
                                          <Fragment key="1">
                                            <img key="0" src={v.wBody} alt="" style={{ position: "absolute", left: "16.6%", top: "60%", width: "66.7%", height: "20%", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 16.6%; top: 60%; width: 66.7%; height: 20%; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                          </Fragment>
                                        ) : null}
                                        {v.wHasFace ? (
                                          <Fragment key="2">
                                            <img key="0" src={v.wFace} alt="" style={{ position: "absolute", left: "52%", top: "56%", width: "40%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 52%; top: 56%; width: 40%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                          </Fragment>
                                        ) : null}
                                        {v.wHasAura ? (
                                          <Fragment key="3">
                                            <span key="0|42.k7mpb7" className="aura-ring sm" aria-hidden="true">
                                              <i key="0" />
                                              <i key="1" />
                                              <i key="2" />
                                              <i key="3" />
                                              <i key="4" />
                                              <i key="5" />
                                            </span>
                                          </Fragment>
                                        ) : null}
                                        {v.wHasFeet ? (
                                          <Fragment key="4">
                                            <img key="0" src={v.wFeet} alt="" style={{ position: "absolute", left: "18%", bottom: "-14%", width: "64%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 18%; bottom: -14%; width: 64%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                          </Fragment>
                                        ) : null}
                                        {v.wHasBag ? (
                                          <Fragment key="5">
                                            <img key="0" src={v.wBag} alt="" style={{ position: "absolute", left: "-14%", top: "30%", width: "40%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: -14%; top: 30%; width: 40%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                          </Fragment>
                                        ) : null}
                                        {v.wHasHead ? (
                                          <Fragment key="6">
                                            <img key="0" src={v.wHead} alt="" style={{ position: "absolute", left: "38%", bottom: "84%", width: "50%", height: "auto", imageRendering: "crisp-edges" }} ref={$css("position: absolute; left: 38%; bottom: 84%; width: 50%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges")} />
                                          </Fragment>
                                        ) : null}
                                      </span>
                                    </span>
                                  </div>
                                  {"\n            "}
                                </Fragment>
                              ))}
                            </Fragment>
                            {"\n          "}
                          </div>
                          {"\n          "}
                          <span key="13|14.1rg59zs" className={`m-pop0 ${v.mPopTeamCls ?? ""}`} aria-hidden="true" style={{ position: "absolute", left: "120px", bottom: "260px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "34px", color: "#e0457a", textShadow: "3px 3px 0 #fff8ec" }}>
                            <Fragment key="0">{""}{$text(v.mPopTeam, 1)}{""}</Fragment>
                          </span>
                          {"\n          "}
                          <div key="15" style={{ position: "absolute", right: "70px", bottom: "86px" }}>
                            {"\n            "}
                            <div key="1" className={v.mMonArena}>
                              <svg key="0" width="176" height="154" viewBox="0 0 16 14" shape-rendering="crispEdges" aria-hidden="true">
                                <path key="0" d={v.mBShp?.o} fill="#3b2a52" />
                                <path key="1" d={v.mBShp?.c} fill={v.mBMonColor} />
                                <path key="2" d={v.mBShp?.d} fill="#3b2a52" fill-opacity="0.22" />
                                <path key="3" d={v.mBShp?.w} fill="#ffffff" />
                                <path key="4" d={v.mBShp?.a} fill="#ff7aa2" />
                              </svg>
                            </div>
                            {"\n          "}
                          </div>
                          {"\n          "}
                          <div key="17" style={{ position: "absolute", right: "120px", bottom: "150px" }}>
                            <svg key="0" className={`m-burst0 ${v.mBurstCls ?? ""}`} width="70" height="70" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
                              <path key="0" d="M4 0h1v3h-1zM4 6h1v3h-1zM0 4h3v1h-3zM6 4h3v1h-3zM1 1h1v1h-1zM7 1h1v1h-1zM1 7h1v1h-1zM7 7h1v1h-1z" fill="#ffd86b" />
                              <path key="1" d="M3 3h3v3h-3z" fill="#ffffff" />
                            </svg>
                          </div>
                          {"\n          "}
                          <span key="19|13.1fem1ob" className={`m-pop0 ${v.mPopMonCls ?? ""}`} aria-hidden="true" style={{ position: "absolute", right: "130px", bottom: "260px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "38px", color: "#d9a12b", textShadow: "3px 3px 0 #3b2a52" }}>
                            <Fragment key="0">{""}{$text(v.mPopMon, 1)}{""}</Fragment>
                          </span>
                          {"\n          "}
                          <p key="21|11.1b0x9gm" role="status" style={{ position: "absolute", left: "0", right: "0", bottom: "12px", margin: "0", textAlign: "center", fontSize: "24px" }}>
                            <Fragment key="0">{""}{$text(v.mBLog, 1)}{""}</Fragment>
                          </p>
                          {"\n          "}
                          {v.mCanTap ? (
                            <Fragment key="23">
                              {"\n            "}
                              <button key="1" className="capy-btn m-tapzone" type="button" aria-label={v.T?.k90} onClick={v.mTap15} style={{ position: "absolute", inset: "0", padding: "0", background: "transparent", border: "0" }} />
                              {"\n            "}
                              {v.mNotArmed ? (
                                <Fragment key="3">
                                  {"\n              "}
                                  <div key="1" className="m-tapcue" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "86px", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: "10px", padding: "6px 18px", border: "4px solid #3b2a52", boxShadow: "4px 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", whiteSpace: "nowrap", pointerEvents: "none", background: "#ff9bb8", color: "#3b2a52" }}>
                                    <svg key="0" className="m-hand" width="40" height="48" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true">
                                      <path key="0" d="M3 0h2v1h-2zM2 1h1v1h-1zM5 1h1v1h-1zM2 2h1v1h-1zM5 2h1v1h-1zM2 3h1v1h-1zM5 3h3v1h-3zM2 4h1v1h-1zM5 4h1v1h-1zM8 4h2v1h-2zM0 5h4v1h-4zM6 5h1v1h-1zM9 5h1v1h-1zM0 6h1v1h-1zM3 6h1v1h-1zM9 6h1v1h-1zM0 7h1v1h-1zM9 7h1v1h-1zM1 8h1v1h-1zM9 8h1v1h-1zM1 9h1v1h-1zM8 9h1v1h-1zM2 10h1v1h-1zM7 10h1v1h-1zM2 11h6v1h-6z" fill="#3b2a52" />
                                      <path key="1" d="M3 1h2v1h-2zM3 2h2v1h-2zM3 3h2v1h-2zM3 4h2v1h-2zM6 4h2v1h-2zM4 5h2v1h-2zM7 5h2v1h-2zM1 6h2v1h-2zM4 6h5v1h-5zM1 7h8v1h-8zM2 8h7v1h-7zM2 9h6v1h-6zM3 10h4v1h-4z" fill="#fff8ec" />
                                    </svg>
                                    <span key="1|11.1nv59jl">
                                      <Fragment key="0">{""}{$text(v.T?.k78, 1)}{""}</Fragment>
                                    </span>
                                    <span key="2|11.1nv619u" style={{ fontSize: "22px" }}>
                                      <Fragment key="0">{""}{$text(v.T?.k79, 1)}{""}</Fragment>
                                    </span>
                                  </div>
                                  {"\n            "}
                                </Fragment>
                              ) : null}
                              {"\n          "}
                            </Fragment>
                          ) : null}
                          {"\n          "}
                          {v.mHasResult ? (
                            <Fragment key="25">
                              {"\n            "}
                              <div key="1" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255, 248, 236, 0.45)" }}>
                                {"\n              "}
                                <div key="1" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "18px 28px", background: "#fff1c9", border: "4px solid #3b2a52", boxShadow: "6px 6px 0 #3b2a52", textAlign: "center" }}>
                                  {"\n                "}
                                  <span key="1|18.j8dcgz" style={{ fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "32px" }}>
                                    <Fragment key="0">{""}{$text(v.mResultTitle, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                "}
                                  <span key="3|17.ud21ba" style={{ fontSize: "23px" }}>
                                    <Fragment key="0">{""}{$text(v.mResultText, 1)}{""}</Fragment>
                                  </span>
                                  {"\n                "}
                                  <button key="5|11.1nvoiru" className="capy-btn" type="button" onClick={v.mContinue} style={{ minHeight: "52px", padding: "6px 22px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                                    <Fragment key="0">{""}{$text(v.T?.k80, 1)}{""}</Fragment>
                                  </button>
                                  {"\n              "}
                                </div>
                                {"\n            "}
                              </div>
                              {"\n          "}
                            </Fragment>
                          ) : null}
                          {"\n        "}
                        </div>
                        {"\n      "}
                      </div>
                      {"\n            "}
                    </Fragment>
                  ) : null}
                  {"\n            "}
                  {v.mCanFight ? (
                    <Fragment key="7">
                      {"\n              "}
                      <button key="1|11.1nvpai3" className="capy-btn" type="button" onClick={v.mFight} style={{ minHeight: "52px", padding: "6px 18px", background: "#ff9bb8", color: "#3b2a52", border: "4px solid #3b2a52", boxShadow: "5px 5px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                        <Fragment key="0">{""}{$text(v.T?.k81, 1)}{""}</Fragment>
                      </button>
                      {"\n            "}
                    </Fragment>
                  ) : null}
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </Fragment>
      ) : null}
    </div>,
  ];
}
