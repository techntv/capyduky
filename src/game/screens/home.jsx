import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';
import { Souvenirs } from './souvenirs.jsx';
import { Outfits } from './outfits.jsx';
import { MenuSettings } from './settings.jsx';
import { EventInfo } from './events.jsx';
import { EventPicker } from './events.jsx';

export function Home(v, host) {
  return v.isHome ? (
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
      {Souvenirs(v, host)}
      {"\n        "}
      {Outfits(v, host)}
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
      {MenuSettings(v, host)}
      {"\n        "}
      {EventInfo(v, host)}
      {"\n        "}
      {EventPicker(v, host)}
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
  ) : null;
}
