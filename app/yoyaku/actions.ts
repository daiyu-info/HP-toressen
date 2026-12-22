"use server";

import { ACCEPT_WEB } from "@/data/yoyaku";
import { PRIVACY_READY } from "@/data/privacy";
import { MIN_MS, checkRate, duplicateTel, logSubmit } from "@/lib/antispam";
import { dbUrl } from "@/lib/kanri/db";
import { addApplication, type Upload } from "@/lib/kanri/ledger";
import { getScheduleLive } from "@/lib/scheduleLive";
import { COURSE_KEYS, clean, missing } from "@/lib/yoyakuCheck";

export type SubmitResult = { ok: true } | { ok: false; msg: string };

const MAX_FILE = 1.5 * 1024 * 1024; // 1枚あたり（画面で縮めてから送るので、ふつうはずっと小さい）

/** "data:image/jpeg;base64,..." → 画像のバイト列（JPEG・PNG だけ受け取る） */
function image(dataUrl: unknown, kind: Upload["kind"]): Upload | null {
  const m = /^data:(image\/(?:jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl ?? ""));
  if (!m) return null;
  const data = Buffer.from(m[2], "base64");
  if (!data.length || data.length > MAX_FILE) return null;
  return { kind, type: m[1], data };
}

/**
 * Web申し込みを受け付けて、予約台帳に入れる。
 * 画面と同じ入力チェックをサーバーでもう一度行い、日程がいま申し込めるかも確かめる。
 */
export async function submitYoyaku(input: {
  token: string;
  course: string;
  term: string;
  subsidy: boolean;
  agree: boolean;
  agree2: boolean;
  agree3?: boolean;
  fields: Record<string, unknown>;
  photo: string;
  license: string[];
  website?: string; // 人には見えない欄（機械による送信の見分け用）
  elapsed?: number; // 入力画面を開いてから送るまでの時間（ミリ秒）
}): Promise<SubmitResult> {
  if (!ACCEPT_WEB || !PRIVACY_READY || !dbUrl()) return { ok: false, msg: "ただいまWebでのお申し込みは受け付けていません。お電話（072-292-6149）でお申し込みください。" };
  // 機械による送信らしいものは、受け付けたふりをして何も保存しない
  if (String(input?.website ?? "").trim()) return { ok: true };
  if (!(Number(input?.elapsed) >= MIN_MS)) return { ok: false, msg: "入力内容をもう一度確かめてから、「この内容で申し込む」を押してください。" };
  const course = String(input?.course);
  if (!(COURSE_KEYS as readonly string[]).includes(course)) return { ok: false, msg: "コースを選び直してください。" };
  const token = String(input.token ?? "").slice(0, 64);
  if (token.length < 16) return { ok: false, msg: "画面を読み込み直して、もう一度お試しください。" };

  const data = clean(input.fields ?? {});
  const miss = missing(data, course);
  if (miss.length) return { ok: false, msg: "まだ入力されていません：" + miss.join("、") };
  if (!input.agree || !input.agree2) return { ok: false, msg: "「確認」の2つのチェックを入れてください。" };
  if (!input.agree3) return { ok: false, msg: "個人情報保護方針への同意のチェックを入れてください。" };
  const photo = image(input.photo, "photo");
  if (!photo) return { ok: false, msg: "証明写真を選んでください。" };
  const license = (Array.isArray(input.license) ? input.license.slice(0, 4) : []).map((x) => image(x, "license"));
  if (course === "c16" && (!license.length || license.some((x) => !x))) return { ok: false, msg: "修了証・免許証の写し（両面）を選んでください。" };

  // 日程がいま申し込めるか（表示している日程にあり、満員・受付終了でない）
  const termCourse = course === "tama" ? "tama" : "crane";
  const term = (await getScheduleLive())[termCourse].find((t) => t.key === String(input.term));
  if (!term) return { ok: false, msg: "選んだ日程は、いまは申し込めません。日程を選び直してください。" };
  if (term.status === "受付終了") return { ok: false, msg: "選んだ日程の受け付けは終了しました。日程を選び直してください。" };
  if (term.status === "満員") return { ok: false, msg: "選んだ日程は満員になりました。日程を選び直してください。" };

  try {
    const busy = await checkRate();
    if (busy) return { ok: false, msg: busy };
    if (await duplicateTel(termCourse, term.key.split("|")[1], data.tel)) {
      return { ok: false, msg: "同じ電話番号で、この日程にすでにお申し込みがあります。内容を変えたいときは、お電話（072-292-6149）でご連絡ください。" };
    }
    const r = await addApplication({
      token,
      course,
      termCourse,
      start: term.key.split("|")[1],
      termForm: term.form,
      data: { ...data, subsidy: input.subsidy ? "1" : "" },
      files: [photo, ...(course === "c16" ? (license as Upload[]) : [])],
    });
    if (!r.ok) return { ok: false, msg: "選んだ日程は満員になりました。日程を選び直してください。" };
    await logSubmit();
    return { ok: true };
  } catch (e) {
    console.error("Web申し込みを保存できませんでした", e);
    return { ok: false, msg: "送信できませんでした。時間をおいてもう一度お試しいただくか、お電話（072-292-6149）でお申し込みください。" };
  }
}
