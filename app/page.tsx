import HomePage from "@/components/pages/HomePage";
import { getSchedule } from "@/lib/schedule";

type Props = { searchParams: Promise<{ mitei?: string; today?: string }> };

/**
 * トップページ。表示できる日程がないコースは自動で「日程調整中」になる（日程は data/schedule.ts）。
 * 確認用: ?mitei=true で全コース「日程調整中」、?today=2027-03-01 で日付を変えて確認。
 */
export default async function Page({ searchParams }: Props) {
  const { mitei, today } = await searchParams;
  const schedule = getSchedule({ today, mitei: mitei === "true" });
  return <HomePage mitei={schedule.mitei} />;
}
