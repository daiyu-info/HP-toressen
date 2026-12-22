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
    pool = new Pool({ connectionString: url, max: 3, ssl: local ? undefined : { rejectUnauthorized: true } });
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
