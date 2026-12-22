"use server";

import { redirect } from "next/navigation";
import { checkPassword, endSession, startSession } from "@/lib/kanri/auth";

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
