import type { Metadata } from "next";
import YoyakuPage from "@/components/pages/YoyakuPage";
import { ACCEPT_WEB, MAIL_READY } from "@/data/yoyaku";
import { PRIVACY_READY } from "@/data/privacy";
import { dbUrl } from "@/lib/kanri/db";
import { getScheduleLive } from "@/lib/scheduleLive";

export const metadata: Metadata = { title: "Web申し込み" };

type Props = { searchParams: Promise<{ start?: string; mitei?: string; today?: string; course?: string }> };

/**
 * Web申し込み。日程は data/schedule.ts から、開いた日に表示する分だけを選ぶ。
 * 空き状況は、予約台帳がつながっていれば申込人数から出す（lib/scheduleLive.ts）。
 * 確認用: ?start=2〜4 で途中の画面から、?mitei=true で「日程調整中」の表示、?today=2027-03-01 で日付を変えて確認。
 */
export default async function Page({ searchParams }: Props) {
  const { start, mitei, today, course } = await searchParams;
  // トップの講習コースのタブから来たときは、そのコースを選んだ状態で開く（?course=crane なら小型移動式クレーン20時間）
  const first = course === "crane" || course === "c20" ? "c20" : course === "c16" ? "c16" : "tama";
  const schedule = await getScheduleLive({ today, mitei: mitei === "true" });
  // 本当に受け付けるのは、data/yoyaku.ts の ACCEPT_WEB が true で、予約台帳がつながっているときだけ。
  // 確認用の ?start= ?today= ?mitei= を付けたときは、いつも見本のまま
  // 個人情報保護方針のページ（data/privacy.ts の PRIVACY_READY）ができていないうちは受け付けない。
  const live = ACCEPT_WEB && PRIVACY_READY && !!dbUrl() && !start && !today && !mitei;
  return <YoyakuPage key={today ?? ""} start={Number(start) || 1} course={first} schedule={schedule} live={live} mailReady={MAIL_READY} />;
}
