import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function LandTitle(v, host) {
  return v.isTitle ? (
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
  ) : null;
}

export function LandIntro(v, host) {
  return v.isIntro ? (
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
  ) : null;
}

export function LandSettings(v, host) {
  return v.isSettings ? (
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
  ) : null;
}

export function LandWin(v, host) {
  return v.isWin ? (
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
  ) : null;
}

export function LandEnd(v, host) {
  return v.isEnd ? (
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
  ) : null;
}

export function LandOver(v, host) {
  return v.isOver ? (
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
  ) : null;
}

export function TouchControls(v, host) {
  return v.showTouch ? (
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
  ) : null;
}

export function CornerMenu(v, host) {
  return v.showCorner ? (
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
  ) : null;
}
