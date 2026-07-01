import React, { useState } from 'react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">
      <h2>{isLogin ? 'ورود به سیستم' : 'ثبت‌نام مراقب'}</h2>
      <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        {!isLogin && (
          <div className="form-group">
            <label>نام و نام خانوادگی</label>
            <input type="text" required placeholder="امین محمدی" />
          </div>
        )}
        <div className="form-group">
          <label>ایمیل یا نام کاربری</label>
          <input type="email" required placeholder="example@mail.com" />
        </div>
        <div className="form-group">
          <label>رمز عبور</label>
          <input type="password" required placeholder="********" />
        </div>
        <button type="submit">{isLogin ? 'ورود' : 'ایجاد حساب کاربری'}</button>
      </form>
      <p className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? 'هنوز حساب ندارید؟ ثبت‌نام کنید' : 'قبلاً ثبت‌نام کردید؟ ورود'}
      </p>
    </div>
  );
}