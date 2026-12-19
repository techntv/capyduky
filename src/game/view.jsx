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
