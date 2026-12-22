/**
 * 講習日程の表示ルール（data/schedule.ts の日程から、いま表示する分を選ぶ）
 * サーバー側（page.tsx）で呼び、結果をページに渡す。
 */
import { FORCE_MITEI, PUBLISH_MONTHS, SCHEDULE, type ScheduleEntry } from "@/data/schedule";

export type Course = "tama" | "crane";

/** ページに渡す日程（JSON にできる形） */
export type Term = {
  key: string; // 例: tama|2027-01-19（予約台帳の講習を表す）
  from: string; // 例: 令和9年1月19日（火）
  to: string; // 例: 21日（木）
  status: string; // 空きあり / 残りわずか / 満員 / 受付終了
  form: number[]; // 申込書に書く日付 [令和年, 月, 日, 令和年, 月, 日]
  due: string; // 申込・振込の目安（開始日の1週間前）例: 令和9年1月12日（火）
  late: boolean; // 1週間前を過ぎてからの申し込み（空きがあれば受け付け、なるべく早く振り込んでもらう）
};

export type Schedule = { tama: Term[]; crane: Term[]; mitei: { tama: boolean; crane: boolean } };

/** Web申し込みの途中の画面（?start=2〜4）の確認用に使う見本の日程 */
const SAMPLE: ScheduleEntry[] = [
  { course: "tama", start: "2027-01-19", end: "2027-01-21", status: "満員" },
  { course: "tama", start: "2027-02-16", end: "2027-02-18", status: "残りわずか" },
  { course: "tama", start: "2027-03-16", end: "2027-03-18", status: "空きあり" },
  { course: "crane", start: "2027-04-20", end: "2027-04-22", status: "残りわずか" },
  { course: "crane", start: "2027-05-18", end: "2027-05-20", status: "空きあり" },
];

const WEEK = "日月火水木金土";

/** "2027-01-19" → UTC の 0時（日付だけを比べるため） */
export function day(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** 日本時間の今日（?today=2027-03-01 で確認用に変えられる） */
export function todayJST(override?: string) {
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return day(override);
  const n = new Date(Date.now() + 9 * 60 * 60 * 1000);
  return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
}

export function addDays(d: Date, n: number) {
  return new Date(d.getTime() + n * 86400000);
}

function addMonths(d: Date, n: number) {
  const r = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, d.getUTCDate()));
  // 月末あふれ（例: 11月30日 + 3か月 → 2月28日）
  if (r.getUTCDate() !== d.getUTCDate()) return new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), 0));
  return r;
}

const reiwa = (d: Date) => d.getUTCFullYear() - 2018;
const wd = (d: Date) => "（" + WEEK[d.getUTCDay()] + "）";

/** 令和9年1月19日（火） */
export function wareki(d: Date) {
  return `令和${reiwa(d)}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日${wd(d)}`;
}

/** 終了日は、開始日と同じ年・月なら省いて書く（21日（木）／2月1日（月）） */
export function shortEnd(s: Date, e: Date) {
  if (s.getUTCFullYear() !== e.getUTCFullYear()) return wareki(e);
  if (s.getUTCMonth() !== e.getUTCMonth()) return `${e.getUTCMonth() + 1}月${e.getUTCDate()}日${wd(e)}`;
  return `${e.getUTCDate()}日${wd(e)}`;
}

const LEVEL = ["空きあり", "残りわずか", "満員"] as const;

/** 台帳の申込人数からの空き状況（定員10人、残り3人以下で「残りわずか」） */
export function seatStatus(n: number) {
  return n >= 10 ? "満員" : 10 - n <= 3 ? "残りわずか" : "空きあり";
}

/**
 * 表に出す空き状況。台帳の人数（count）があれば、それと data/schedule.ts の status のうち厳しいほう。
 * （data/schedule.ts で「満員」にすれば、人数に関係なく締め切れる）
 */
function seat(x: ScheduleEntry, count?: number) {
  if (count == null) return x.status;
  const a = LEVEL.indexOf(x.status), b = LEVEL.indexOf(seatStatus(count) as (typeof LEVEL)[number]);
  return LEVEL[Math.max(a, b)];
}

function toTerm(x: ScheduleEntry, today: Date, count?: number): Term {
  const s = day(x.start), e = day(x.end), due = addDays(s, -7);
  return {
    key: `${x.course}|${x.start}`,
    from: wareki(s),
    to: shortEnd(s, e),
    status: today >= s ? "受付終了" : seat(x, count), // 開始日の前日まで受け付ける
    form: [reiwa(s), s.getUTCMonth() + 1, s.getUTCDate(), reiwa(e), e.getUTCMonth() + 1, e.getUTCDate()],
    due: wareki(due),
    late: today > due,
  };
}

/**
 * いま表示する日程。
 * - 最終日を過ぎたものは出さない
 * - 開始日が PUBLISH_MONTHS か月先より後のものは、まだ出さない
 * - counts（台帳の申込人数。キーは "tama|2027-01-19"）を渡すと、空き状況を人数から出す
 */
export function getSchedule(opts: { today?: string; mitei?: boolean; counts?: Record<string, number> | null } = {}): Schedule {
  const today = todayJST(opts.today);
  const limit = addMonths(today, PUBLISH_MONTHS);
  const pick = (c: Course) =>
    SCHEDULE
      .filter((x) => x.course === c && day(x.end) >= today && day(x.start) <= limit)
      .sort((a, b) => a.start.localeCompare(b.start))
      .map((x) => toTerm(x, today, opts.counts ? (opts.counts[`${x.course}|${x.start}`] ?? 0) : undefined));
  const force = FORCE_MITEI || !!opts.mitei;
  const tama = force ? [] : pick("tama");
  const crane = force ? [] : pick("crane");
  return { tama, crane, mitei: { tama: tama.length === 0, crane: crane.length === 0 } };
}

/** Web申し込みの途中の画面（?start=2〜4）の確認用：期間に関係なく見本の日程を使う */
export function sampleTerm(c: Course): Term {
  const x = SAMPLE.filter((s) => s.course === c)[1];
  return toTerm(x, day("2000-01-01"));
}
