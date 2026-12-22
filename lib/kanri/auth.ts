/**
 * 管理画面のログイン。パスワードは Vercel の設定の ADMIN_PASSWORD。
 * ログインすると、署名を付けた印（クッキー）を14日間ブラウザに残す。
 * パスワードを変えると、それまでのログインはすべて切れる。
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "kanri";
const DAYS = 14;

export function hasPassword() {
  return !!process.env.ADMIN_PASSWORD;
}

function sign(exp: number) {
  const key = createHash("sha256").update("kanri-session:" + (process.env.ADMIN_PASSWORD || "")).digest();
  return createHmac("sha256", key).update(String(exp)).digest("base64url");
}

function same(a: string, b: string) {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}

export function checkPassword(pw: string) {
  const real = process.env.ADMIN_PASSWORD || "";
  return !!real && same(pw, real);
}

export async function startSession() {
  const exp = Date.now() + DAYS * 864e5;
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/kanri",
    maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/kanri" });
}

/** ログインしているか */
export async function loggedIn() {
  if (!hasPassword()) return false;
  const v = (await cookies()).get(COOKIE)?.value || "";
  const [e, s] = v.split(".");
  const exp = Number(e);
  if (!exp || exp < Date.now() || !s) return false;
  return same(s, sign(exp));
}
