"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export default function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction, pending] = useActionState(loginAction, undefined);
  return (
    <form action={formAction}>
      <input type="hidden" name="next" value={nextPath} />
      {state?.error && <div className="admin-error">{state.error}</div>}
      <div className="admin-form-field">
        <label htmlFor="user">Kullanıcı Adı</label>
        <input id="user" name="user" type="text" autoComplete="username" required />
      </div>
      <div className="admin-form-field">
        <label htmlFor="pass">Şifre</label>
        <input id="pass" name="pass" type="password" autoComplete="current-password" required />
      </div>
      <button type="submit" className="admin-btn" style={{ width: "100%" }} disabled={pending}>
        {pending ? "Giriş yapılıyor…" : "Giriş Yap"}
      </button>
    </form>
  );
}
