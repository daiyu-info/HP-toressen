"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, loggedIn, startSession } from "@/lib/kanri/auth";
import { addBooking, cancelBooking, isTerm, markSeen, restoreBooking, setContact, setFlag, setMemo } from "@/lib/kanri/ledger";

export async function login(_: string, form: FormData): Promise<string> {
  const pw = String(form.get("pw") || "");
  if (!checkPassword(pw)) {
    // 何度も試されにくいように、間違えたときは少し待たせる
    await new Promise((r) => setTimeout(r, 1500));
    return "パスワードが違います。";
  }
  await startSession();
  redirect("/kanri");
}

export async function logout() {
  await endSession();
  redirect("/kanri/login");
}

export type Result = { ok: boolean; msg: string };

/** ログインしていなければ止める（すべての操作の最初に呼ぶ） */
async function guard() {
  if (!(await loggedIn())) redirect("/kanri/login");
}

const clip = (s: unknown, n: number) => String(s ?? "").trim().slice(0, n);
const kindOf = (k: unknown) => (k === "c16" || k === "c20" ? k : null);

/** 電話の問い合わせで席を押さえる */
export async function hold(key: string, name: string, tel: string, kind?: string): Promise<Result> {
  await guard();
  const [course, start] = String(key).split("|");
  const nm = clip(name, 60), tl = clip(tel, 30), k = kindOf(kind);
  if (!nm || !tl) return { ok: false, msg: "お名前と電話番号を入れてください。" };
  if (course === "crane" && !k) return { ok: false, msg: "16時間か20時間か、コースを選んでください。" };
  if (!isTerm(course, start)) return { ok: false, msg: "日程が見つかりません。画面を読み込み直してください。" };
  const id = await addBooking(course, start, nm, tl, "phone", course === "crane" ? k : null);
  revalidatePath("/kanri");
  if (!id) return { ok: false, msg: "満員のため押さえられません。" };
  return { ok: true, msg: `${nm} 様の席を押さえました（申込書待ち）。` };
}

export async function toggle(id: number, key: "form" | "paid", value: boolean) {
  await guard();
  await setFlag(Number(id), key === "form" ? "form" : "paid", !!value);
  revalidatePath("/kanri");
}

/** Web 申し込みのお知らせを「確認しました」にする */
export async function seen(ids: number[]) {
  await guard();
  const list = (Array.isArray(ids) ? ids : []).map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 200);
  if (list.length) await markSeen(list);
  revalidatePath("/kanri");
}

/** お名前・電話番号を直す */
export async function saveContact(id: number, name: string, tel: string, kind?: string): Promise<Result> {
  await guard();
  const nm = clip(name, 60), tl = clip(tel, 30);
  if (!nm || !tl) return { ok: false, msg: "お名前と電話番号を入れてください。" };
  await setContact(Number(id), nm, tl, kindOf(kind));
  revalidatePath("/kanri");
  return { ok: true, msg: "直しました。" };
}

export async function saveMemo(id: number, memo: string) {
  await guard();
  await setMemo(Number(id), clip(memo, 2000));
  revalidatePath("/kanri");
}

export async function cancel(id: number, name: string): Promise<Result> {
  await guard();
  await cancelBooking(Number(id));
  revalidatePath("/kanri");
  return { ok: true, msg: `${clip(name, 60)} 様をキャンセルしました。席が1つ空きました。` };
}

export async function restore(id: number, name: string): Promise<Result> {
  await guard();
  const ok = await restoreBooking(Number(id));
  revalidatePath("/kanri");
  if (!ok) return { ok: false, msg: "満員のため元に戻せません。先にほかの方の席を空けてください。" };
  return { ok: true, msg: `${clip(name, 60)} 様を元に戻しました（キャンセル前の状態とメモのまま）。` };
}
