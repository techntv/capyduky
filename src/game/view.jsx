// Generated once by scripts/xdc-to-jsx.mjs from the <x-dc> template in legacy/index.html, then split by hand into
// src/game/screens/. Edit these files directly; the element-tree oracle (test/oracle.test.js) checks them against x-dc.
// <helmet> tags not rendered here (load them from index.html):
//   <link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&amp;family=VT323&amp;display=swap" rel="stylesheet">
// The <helmet> CSS is in public/game.css.
import React, { Fragment } from 'react';
import { $list, $text, $or, $css } from './jsx-helpers.jsx';
import { Login } from './screens/login.jsx';
import { Language } from './screens/language.jsx';
import { Souvenirs } from './screens/souvenirs.jsx';
import { Outfits } from './screens/outfits.jsx';
import { MenuSettings } from './screens/settings.jsx';
import { EventInfo, EventPicker } from './screens/events.jsx';
import { MoreGames } from './screens/more-games.jsx';
import { Shop } from './screens/shop.jsx';
import { LandTitle, LandIntro, LandSettings, LandWin, LandEnd, LandOver, TouchControls, CornerMenu } from './screens/lands.jsx';
import { Menu } from './screens/menu.jsx';
import { Mukbang } from './screens/mukbang.jsx';
import { Merge } from './screens/merge.jsx';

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
        {LandTitle(v, host)}
        {"\n\n    "}
        {LandIntro(v, host)}
        {"\n\n    "}
        {Shop(v, host)}
        {"\n\n    "}
        {LandSettings(v, host)}
        {"\n\n    "}
        {LandWin(v, host)}
        {"\n\n    "}
        {LandEnd(v, host)}
        {"\n\n    "}
        {LandOver(v, host)}
        {"\n\n    "}
        {TouchControls(v, host)}
        {"\n\n    "}
        {CornerMenu(v, host)}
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
      {Menu(v, host)}
      {"\n\n  "}
      {Mukbang(v, host)}
      {"\n\n  "}
      {Merge(v, host)}
    </div>,
  ];
}
