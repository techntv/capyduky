import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function Mukbang(v, host) {
  return v.isMukbang ? (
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
  ) : null;
}
