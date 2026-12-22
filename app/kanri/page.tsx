import { redirect } from "next/navigation";
import { loggedIn } from "@/lib/kanri/auth";
import { dbStatus } from "@/lib/kanri/db";
import { getBoard } from "@/lib/kanri/ledger";
import { todayJST, wareki } from "@/lib/schedule";
import { logout } from "./actions";
import Board from "./Board";
import Header from "./Header";

export const dynamic = "force-dynamic";

const DB_TEXT = {
  none: "データベースがまだつながっていません。Vercel の画面からデータベースをつないでください。",
  error: "データベースにつながりません。しばらくたってから読み込み直すか、Vercel の設定を確かめてください。",
} as const;

type Props = { searchParams: Promise<{ today?: string }> };

/** 予約台帳（?today=2027-01-14 で、その日に開いたときの締切の判定を確認できる） */
export default async function Page({ searchParams }: Props) {
  if (!(await loggedIn())) redirect("/kanri/login");
  const today = todayJST((await searchParams).today);
  const right = (
    <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: "15px" }}>今日：{wareki(today)}</span>
      <form action={logout}>
        <button type="submit" style={{ font: "inherit", cursor: "pointer", background: "none", border: "none", padding: 0, color: "#FFFFFF", fontSize: "15px", fontWeight: 700, minHeight: "44px", textDecoration: "underline" }}>ログアウト</button>
      </form>
    </div>
  );
  const st = await dbStatus();
  if (st !== "ok") {
    return (
      <>
        <Header right={right} />
        <main style={{ maxWidth: "1160px", margin: "0 auto", padding: "28px 20px" }}>
          <p role="alert" style={{ margin: 0, padding: "16px 20px", borderRadius: "8px", background: st === "none" ? "#FDE9C4" : "#FDE2E0", color: st === "none" ? "#7A3E00" : "#B42318", fontSize: "16px", fontWeight: 700 }}>{DB_TEXT[st]}</p>
        </main>
      </>
    );
  }
  const terms = await getBoard(today);
  return (
    <>
      <Header right={right} />
      <Board terms={terms} />
    </>
  );
}
