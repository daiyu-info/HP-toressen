import { redirect } from "next/navigation";
import { hasPassword, loggedIn } from "@/lib/kanri/auth";
import Header from "../Header";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function Page() {
  if (await loggedIn()) redirect("/kanri");
  return (
    <>
    <Header />
    <main style={{ maxWidth: "420px", margin: "0 auto", padding: "32px 20px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 900, color: "#14407C" }}>ログイン</h1>
      {hasPassword() ? (
        <>
          <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.8 }}>事務所で決めたパスワードを入れてください。</p>
          <LoginForm />
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.7, color: "#4A5463" }}>パスワードを忘れたときは、ホームページを管理している担当者に連絡してください。</p>
        </>
      ) : (
        <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.8, background: "#FFFFFF", borderRadius: "8px", padding: "20px" }}>
          パスワードがまだ設定されていません。Vercel の設定画面で ADMIN_PASSWORD を入れてください。
        </p>
      )}
    </main>
    </>
  );
}
