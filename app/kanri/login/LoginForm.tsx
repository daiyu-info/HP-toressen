"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [err, act, pending] = useActionState(login, "");
  return (
    <form action={act} style={{ background: "#FFFFFF", borderRadius: "8px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label htmlFor="pw" style={{ fontSize: "15px", fontWeight: 700 }}>パスワード</label>
        <input id="pw" name="pw" type="password" required autoComplete="current-password" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", boxSizing: "border-box" }} />
      </div>
      {err && <p id="loginerr" role="alert" style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#B42318" }}>{err}</p>}
      <button type="submit" disabled={pending} style={{ font: "inherit", minHeight: "52px", border: 0, borderRadius: "4px", background: "#DDAE35", color: "#14407C", fontSize: "17px", fontWeight: 700, cursor: "pointer" }}>
        {pending ? "確認しています…" : "ログインする"}
      </button>
    </form>
  );
}
