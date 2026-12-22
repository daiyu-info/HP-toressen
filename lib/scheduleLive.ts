/**
 * Web申し込みに出す日程（サーバー側だけで使う）。
 * 予約台帳のデータベースがつながっていれば、空き状況を台帳の申込人数から出す。
 * つながっていない・読めないときは、data/schedule.ts の status のまま出す。
 */
import { dbUrl } from "@/lib/kanri/db";
import { seatCounts } from "@/lib/kanri/ledger";
import { getSchedule } from "@/lib/schedule";

export async function getScheduleLive(opts: { today?: string; mitei?: boolean } = {}) {
  let counts: Record<string, number> | null = null;
  if (dbUrl()) {
    try {
      counts = await seatCounts();
    } catch (e) {
      console.error("台帳の人数が読めないため、data/schedule.ts の空き状況で表示します", e);
    }
  }
  return getSchedule({ ...opts, counts });
}
