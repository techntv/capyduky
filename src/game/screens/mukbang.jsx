import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';
import { MkTable, MkDress } from './mukbang-table.jsx';
import { MkJelly, MkTea } from './mukbang-kitchen.jsx';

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
          {MkTable(v, host)}
          {"\n\n        "}
          {MkDress(v, host)}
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
          {MkJelly(v, host)}
          {"\n\n        "}
          {MkTea(v, host)}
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
