/**
 * 予約台帳のデータベース（PostgreSQL）につなぐ。サーバー側だけで使う。
 * 接続先は Vercel の設定の DATABASE_URL（Neon をつなぐと自動で入る）。
 */
import { Pool } from "pg";

let pool: Pool | null = null;

export function dbUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
}

export function db() {
  const url = dbUrl();
  if (!url) throw new Error("DATABASE_URL が設定されていません");
  if (!pool) {
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url) || url.includes("host=/");
    pool = new Pool({ connectionString: url, max: 3, connectionTimeoutMillis: 5000, ssl: local ? undefined : { rejectUnauthorized: true } });
  }
  return pool;
}

/** つながるかどうか（管理画面の表示用） */
export async function dbStatus(): Promise<"ok" | "none" | "error"> {
  if (!dbUrl()) return "none";
  try {
    await db().query("select 1");
    return "ok";
  } catch (e) {
    console.error("データベースにつながりません", e);
    return "error";
  }
}

let ready: Promise<void> | null = null;

/** 台帳の表がなければ作る（最初に使ったときに1回だけ） */
export function ensureSchema() {
  if (!ready) {
    ready = db()
      .query(`
        create table if not exists bookings (
          id bigserial primary key,
          course text not null,
          start date not null,
          seat smallint not null check (seat between 1 and 10),
          name text not null,
          tel text not null default '',
          via text not null default 'phone',
          form boolean not null default false,
          paid boolean not null default false,
          memo text not null default '',
          created_at timestamptz not null default now(),
          cancelled_at timestamptz
        );
        create unique index if not exists bookings_seat on bookings (course, start, seat) where cancelled_at is null;
        -- 事務所の方がまだ見ていない Web 申し込み（台帳のいちばん上にお知らせを出す）。前からある方は見たことにする
        alter table bookings add column if not exists seen boolean not null default true;
        -- 小型移動式クレーンのコース（c16＝16時間／c20＝20時間）。同じ日に2つのコースを一緒に行い、席10個を分け合う
        alter table bookings add column if not exists kind text;
        create table if not exists applications (
          booking_id bigint primary key references bookings (id),
          token text unique,
          course text not null,
          data jsonb not null,
          term_form jsonb not null,
          applied_at timestamptz not null default now()
        );
        create table if not exists booking_files (
          id bigserial primary key,
          booking_id bigint not null references bookings (id),
          kind text not null,
          type text not null,
          data bytea not null
        );
        create index if not exists booking_files_booking on booking_files (booking_id);
      `)
      .then(() => undefined)
      .catch((e) => {
        ready = null;
        throw e;
      });
  }
  return ready;
}
