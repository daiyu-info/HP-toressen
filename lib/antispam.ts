/**
 * Web申し込みのいたずら対策（サーバー側だけで使う）。外部のサービスは使わない。
 *
 * - 人には見えない入力欄（website）に何か入っていたら、機械による送信とみなす
 * - 入力画面を開いてから送るまでが短すぎるもの（8秒未満）は受け付けない
 * - 同じところ（IPアドレス）からの申し込みは、1時間に10件・1日に30件まで
 *   （会社でまとめて申し込む場合を考えて多めにしている。IPアドレスはそのまま残さず、元に戻せない形で記録し、2日で消す）
 * - 同じ日程に同じ電話番号の申し込みがすでにあれば受け付けない
 */
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { db, ensureSchema } from "@/lib/kanri/db";

export const MIN_MS = 8000;
const PER_HOUR = 10;
const PER_DAY = 30;

async function ipHash() {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  return createHash("sha256").update("hp-toressen:" + ip).digest("base64url").slice(0, 22);
}

async function ensureLog() {
  await ensureSchema();
  await db().query(`create table if not exists submit_log (ip text not null, at timestamptz not null default now()); create index if not exists submit_log_ip on submit_log (ip, at);`);
}

/** 受け付けてよいか。だめなら、申し込んだ方に見せる文 */
export async function checkRate(): Promise<string | null> {
  await ensureLog();
  const ip = await ipHash();
  await db().query(`delete from submit_log where at < now() - interval '2 days'`);
  const { rows } = await db().query(
    `select count(*) filter (where at > now() - interval '1 hour')::int as h, count(*) filter (where at > now() - interval '1 day')::int as d from submit_log where ip = $1`,
    [ip],
  );
  if (rows[0].h >= PER_HOUR || rows[0].d >= PER_DAY) return "短い時間に多くのお申し込みがあったため、受け付けを止めています。お手数ですが、お電話（072-292-6149）でお申し込みください。";
  return null;
}

/** 受け付けた申し込みを数える */
export async function logSubmit() {
  await ensureLog();
  await db().query(`insert into submit_log (ip) values ($1)`, [await ipHash()]);
}

/** 同じ日程に同じ電話番号の申し込みがあるか（キャンセルした方は数えない） */
export async function duplicateTel(course: string, start: string, tel: string) {
  const digits = tel.replace(/\D/g, "");
  if (digits.length < 9) return false;
  await ensureSchema();
  const { rows } = await db().query(
    `select 1 from bookings where course = $1 and start = $2::date and cancelled_at is null and regexp_replace(tel, '\\D', '', 'g') = $3 limit 1`,
    [course, start, digits],
  );
  return rows.length > 0;
}
