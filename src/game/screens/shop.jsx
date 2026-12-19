import React, { Fragment } from 'react';
import { $list, $text, $css } from '../jsx-helpers.jsx';

export function Shop(v, host) {
  return v.isShop ? (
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
  ) : null;
}
