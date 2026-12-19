import React, { Fragment } from 'react';
import { $text } from '../jsx-helpers.jsx';

export function Login(v, host) {
  return v.isAuth ? (
    <Fragment key="1">
      {"\n        "}
      <div key="1" className="auth-capy" aria-hidden="true">
        {v.hasSpr ? (
          <Fragment key="0">
            <img key="0" className="capy-bob" src={v.spr?.capy0} alt="" />
          </Fragment>
        ) : null}
      </div>
      {"\n        "}
      <h1 key="3|14.w244i1" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "44px", lineHeight: "1.05", textAlign: "center" }}>
        Capybara Du Ký
      </h1>
      {"\n        "}
      {v.authMenu ? (
        <Fragment key="5">
          {"\n          "}
          <div key="1" style={{ display: "flex", flexDirection: "column", gap: "18px", width: "100%", maxWidth: "420px" }}>
            {"\n            "}
            <button key="1|55.1hbgu9p" className="capy-btn bb-btn" type="button" onClick={v.openLogin} style={{ background: "#8fd0ff", boxShadow: "inset 0 -8px 0 #5aa8e0, 0 7px 0 #3b2a52", width: "100%", minHeight: "88px", display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", padding: "10px 22px", boxSizing: "border-box", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.05" }}>
              <span key="0|42.fx23py" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span key="0|9.1i677k0">
                  Đăng nhập
                </span>
                <span key="1|7.1w2i5d9" style={{ fontSize: "20px", fontWeight: "400" }}>
                  Sign in
                </span>
              </span>
            </button>
            {"\n            "}
            <button key="3|76.1ko19cb" className="capy-btn bb-btn" type="button" onClick={v.openCreate} style={{ background: "#ff9bb8", boxShadow: "inset 0 -8px 0 #e0668e, 0 7px 0 #3b2a52", width: "100%", minHeight: "88px", display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", padding: "10px 22px", boxSizing: "border-box", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.05" }}>
              <span key="0|63.1ldrdgk" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span key="0|17.ldmj4a">
                  Tạo tài khoản mới
                </span>
                <span key="1|20.1924uy9" style={{ fontSize: "20px", fontWeight: "400" }}>
                  Create a new account
                </span>
              </span>
            </button>
            {"\n          "}
          </div>
          {"\n        "}
        </Fragment>
      ) : null}
      {"\n        "}
      {v.authForm ? (
        <Fragment key="7">
          {"\n          "}
          <div key="1" className="capy-panel" style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", maxWidth: "440px", boxSizing: "border-box", padding: "18px 20px", background: "#fff8ec", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "18px", boxShadow: "0 8px 0 #3b2a52" }}>
            {"\n            "}
            <h2 key="1|49.13y77qt" style={{ margin: "0", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "30px", lineHeight: "1.1" }}>
              <Fragment key="0">{""}{$text(v.authTitle, 1)}{""}</Fragment>
              <br key="1" />
              <span key="2|17.1vwc1do" style={{ fontSize: "20px", fontWeight: "400", color: "#6b4f8a" }}>
                <Fragment key="0">{""}{$text(v.authTitleEn, 1)}{""}</Fragment>
              </span>
            </h2>
            {"\n            "}
            <label key="3|20.11s1hg9" htmlFor="capy-acc-name" style={{ fontSize: "21px" }}>
              Tên tài khoản · Name
            </label>
            {"\n            "}
            <input key="5" id="capy-acc-name" ref={v.setAuthName} type="text" autocomplete="username" spellcheck="false" maxlength="16" onInput={v.onAuthName} onKeyDown={v.onAuthKey} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "6px 14px", background: "#ffffff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px", outline: "none" }} />
            {"\n            "}
            <label key="7|19.qgdscu" htmlFor="capy-acc-pw" style={{ fontSize: "21px" }}>
              Mật khẩu · Password
            </label>
            {"\n            "}
            <input key="9" id="capy-acc-pw" ref={v.setAuthPw} type="password" autocomplete={v.authPwAuto} maxlength="40" onInput={v.onAuthPw} onKeyDown={v.onAuthKey} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "6px 14px", background: "#ffffff", color: "#3b2a52", border: "4px solid #3b2a52", borderRadius: "12px", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "24px", outline: "none" }} />
            {"\n            "}
            <p key="11|14.t4ypr1" style={{ margin: "0", fontSize: "18px", lineHeight: "1.15", color: "#6b4f8a" }}>
              <Fragment key="0">{""}{$text(v.authNote, 1)}{""}</Fragment>
            </p>
            {"\n            "}
            {v.hasAuthMsg ? (
              <Fragment key="13">
                <p key="0|13.1579lqm" role="status" style={{ margin: "0", padding: "4px 10px", background: "#ffd6e2", border: "3px solid #3b2a52", borderRadius: "10px", fontSize: "20px", lineHeight: "1.15" }}>
                  <Fragment key="0">{""}{$text(v.authMsg, 1)}{""}</Fragment>
                </p>
              </Fragment>
            ) : null}
            {"\n            "}
            <div key="15" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {"\n              "}
              <button key="1|17.3slvir" className="capy-btn" type="button" onClick={v.authBack} style={{ minHeight: "50px", padding: "4px 18px", background: "#fff8ec", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #c9b6ff", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "21px" }}>
                ← Quay lại · Back
              </button>
              {"\n              "}
              <button key="3|17.h0ex5p" className="capy-btn" type="button" onClick={v.authGo} style={{ flex: "1 1 auto", minHeight: "50px", padding: "4px 18px", background: "#a6e8b0", color: "#3b2a52", border: "3px solid #3b2a52", borderRadius: "12px", boxShadow: "0 4px 0 #3b2a52", fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: "700", fontSize: "22px" }}>
                <Fragment key="0">{""}{$text(v.authGoLabel, 1)}{""}</Fragment>
              </button>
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
