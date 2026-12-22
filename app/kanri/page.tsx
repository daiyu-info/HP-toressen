import { redirect } from "next/navigation";
import { loggedIn } from "@/lib/kanri/auth";
import { dbStatus } from "@/lib/kanri/db";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

const DB_TEXT = {
  ok: ["#DDF0E3", "#14532D", "データベースにつながっています。"],
  none: ["#FDE9C4", "#7A3E00", "データベースがまだつながっていません。Vercel の画面からデータベースをつないでください。"],
  error: ["#FDE2E0", "#B42318", "データベースにつながりません。Vercel の設定を確かめてください。"],
} as const;

/** 予約台帳のトップ（いまはログインとデータベースの接続の確認だけ。台帳は次の段階で作る） */
export default async function Page() {
  if (!(await loggedIn())) redirect("/kanri/login");
  const [bg, fg, text] = DB_TEXT[await dbStatus()];
  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 20px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
        <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 900, color: "#14407C" }}>予約台帳</h1>
        <form action={logout}>
          <button type="submit" style={{ font: "inherit", minHeight: "44px", padding: "0 18px", border: "1px solid #14407C", borderRadius: "4px", background: "#FFFFFF", color: "#14407C", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}>ログアウト</button>
        </form>
      </div>
      <p style={{ margin: 0, padding: "16px 20px", borderRadius: "8px", background: bg, color: fg, fontSize: "16px", fontWeight: 700 }}>{text}</p>
      <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.8 }}>台帳の画面は準備中です。</p>
    </main>
  );
}
