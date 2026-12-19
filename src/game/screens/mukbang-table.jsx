import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function MkTable(v, host) {
  return v.mkTable ? (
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
  ) : null;
}

export function MkDress(v, host) {
  return v.mkDress ? (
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
  ) : null;
}
