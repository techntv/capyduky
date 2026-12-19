import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function MkJelly(v, host) {
  return v.mkJelly ? (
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
  ) : null;
}

export function MkTea(v, host) {
  return v.mkTea ? (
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
  ) : null;
}
