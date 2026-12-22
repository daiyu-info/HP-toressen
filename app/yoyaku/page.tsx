import type { Metadata } from "next";
import YoyakuPage from "@/components/pages/YoyakuPage";
import { getScheduleLive } from "@/lib/scheduleLive";

export const metadata: Metadata = { title: "Web申し込み" };

type Props = { searchParams: Promise<{ start?: string; mitei?: string; today?: string }> };

/**
 * Web申し込み。日程は data/schedule.ts から、開いた日に表示する分だけを選ぶ。
 * 空き状況は、予約台帳がつながっていれば申込人数から出す（lib/scheduleLive.ts）。
 * 確認用: ?start=2〜4 で途中の画面から、?mitei=true で「日程調整中」の表示、?today=2027-03-01 で日付を変えて確認。
 */
export default async function Page({ searchParams }: Props) {
  const { start, mitei, today } = await searchParams;
  const schedule = await getScheduleLive({ today, mitei: mitei === "true" });
  return <YoyakuPage key={today ?? ""} start={Number(start) || 1} schedule={schedule} />;
}
