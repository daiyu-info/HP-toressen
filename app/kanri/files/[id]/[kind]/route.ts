/**
 * 予約台帳から、Web で申し込んだ方の申込書（PDF）・証明写真・修了証などの写しを開く。
 * ログインしている人だけ。
 *   /kanri/files/{予約の番号}/form   … 申込書の PDF（保存した入力内容から、開くたびに作る）
 *   /kanri/files/{ファイルの番号}/file … 証明写真・写しの画像
 */
import { loggedIn } from "@/lib/kanri/auth";
import { getApplication, getFile, getPhotoOf } from "@/lib/kanri/ledger";
import { buildForm } from "@/lib/fillForm";
import { makeFormPdf } from "@/lib/formPdf";

export const dynamic = "force-dynamic";

const COURSE = { tama: "玉掛け", c20: "小型移動式クレーン20時間", c16: "小型移動式クレーン16時間" } as Record<string, string>;
const NO_STORE = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

export async function GET(_: Request, { params }: { params: Promise<{ id: string; kind: string }> }) {
  if (!(await loggedIn())) return new Response("ログインしてください。", { status: 401, headers: NO_STORE });
  const { id: raw, kind } = await params;
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id <= 0) return new Response("見つかりません。", { status: 404, headers: NO_STORE });

  if (kind === "file") {
    const f = await getFile(id);
    if (!f) return new Response("見つかりません。", { status: 404, headers: NO_STORE });
    return new Response(new Uint8Array(f.data), { headers: { ...NO_STORE, "Content-Type": f.type } });
  }

  if (kind === "form") {
    const a = await getApplication(id);
    if (!a) return new Response("見つかりません。", { status: 404, headers: NO_STORE });
    const [y, m, d] = a.applied.split("-").map(Number);
    const pages = buildForm({ ...a.data, course: a.course }, a.term_form, new Date(y, m - 1, d));
    const photo = await getPhotoOf(id);
    const pdf = await makeFormPdf(a.course, pages, photo ? { data: new Uint8Array(photo.data), type: photo.type } : undefined);
    const name = `申込書_${(a.data.name || "").replace(/[\s\\/:*?"<>|]+/g, "")}_${COURSE[a.course] ?? a.course}_${a.start}.pdf`;
    return new Response(new Uint8Array(pdf), {
      headers: { ...NO_STORE, "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="form.pdf"; filename*=UTF-8''${encodeURIComponent(name)}` },
    });
  }
  return new Response("見つかりません。", { status: 404, headers: NO_STORE });
}
