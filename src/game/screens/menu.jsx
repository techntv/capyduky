import React, { Fragment } from 'react';
import { $text, $css } from '../jsx-helpers.jsx';
import { Login } from './login.jsx';
import { Language } from './language.jsx';
import { MoreGames } from './more-games.jsx';
import { Home } from './home.jsx';

export function Menu(v, host) {
  return v.isMenu ? (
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
            {/* music on/off right on the home screen (the same toggle as in a land) */}
            <button key="6" type="button" aria-label={v.musicOn ? v.T?.k85 : v.T?.k86} title={v.musicOn ? v.T?.k85 : v.T?.k86} aria-pressed={v.musicOn} className="capy-btn home-music" onClick={v.toggleMusic} style={{ position: "absolute", top: "144px", right: "16px", zIndex: "3", width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "14px", boxShadow: "0 5px 0 #c9b6ff" }}>
              <svg key="0" width="26" height="26" viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
                <path key="0" d="M0 3h2v2h-2zM2 2h1v4h-1zM3 1h1v6h-1z" fill="#3b2a52" />
                {v.musicOn
                  ? <path key="1" d="M5 3h1v2h-1zM6 1h1v1h-1zM7 2h1v4h-1zM6 6h1v1h-1z" fill="#ff7aa2" />
                  : <path key="2" d="M5 2h1v1h-1zM7 2h1v1h-1zM6 3h1v2h-1zM5 5h1v1h-1zM7 5h1v1h-1z" fill="#9b84e8" />}
              </svg>
            </button>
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
          {Language(v, host)}
          {"\n      "}
          {Home(v, host)}
          {"\n      "}
          {MoreGames(v, host)}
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
  ) : null;
}
