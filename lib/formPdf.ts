/**
 * 受講申込書の PDF を作る（サーバー側で使う）。
 * 申込書の画像（public/assets/forms/）の上に、buildForm で作った文字・丸・チェックを書き込む。
 * 証明写真があれば、画面の見本と同じ位置に貼る。
 * 使うファイル：public/assets/forms/*.png と assets/fonts/*.ttf（使う API の設定で Vercel に一緒に載せる）。
 * フォントは文字が抜けるため、一部だけでなく丸ごと埋め込む（1件 1.7MB ほど）。
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, clip, endPath, popGraphicsState, pushGraphicsState, rectangle, rgb } from "pdf-lib";
import type { Page } from "./fillForm";

const W = 910;
const H = 1286;
const K = 595.28 / W; // A4 の幅に合わせる
const INK = rgb(0x14 / 255, 0x20 / 255, 0x6e / 255);

const IMAGES: Record<string, string[]> = {
  tama: ["form-tama.png"],
  c20: ["form-c20.png"],
  c16: ["form-c16a.png", "form-c16b.png"],
};

const root = () => process.cwd();

export async function makeFormPdf(course: string, pages: Page[], photo?: { data: Uint8Array; type: string }) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle("受講申込書");
  const font = await doc.embedFont(await readFile(path.join(root(), "assets/fonts/ZenKakuGothicNew-Medium.ttf")), { subset: false });
  const files = IMAGES[course] || IMAGES.tama;

  for (let i = 0; i < files.length; i++) {
    const p = pages[i] || { t: [], o: [], c: [] };
    const bg = await doc.embedPng(await readFile(path.join(root(), "public/assets/forms", files[i])));
    const page = doc.addPage([W * K, H * K]);
    const ph = H * K;
    page.drawImage(bg, { x: 0, y: 0, width: W * K, height: ph });

    // 証明写真（画面の見本と同じ位置。はみ出す分は切り取る）
    if (i === 0 && photo) {
      const img = photo.type.includes("png") ? await doc.embedPng(photo.data) : /jpe?g/.test(photo.type) ? await doc.embedJpg(photo.data) : null;
      if (img) {
        const bx = 0.82 * W * K, bw = 0.108 * W * K, bh = 0.096 * ph, by = ph - 0.072 * ph - bh;
        const sc = Math.max(bw / img.width, bh / img.height);
        const iw = img.width * sc, ih = img.height * sc;
        page.pushOperators(pushGraphicsState(), rectangle(bx, by, bw, bh), clip(), endPath());
        page.drawImage(img, { x: bx + (bw - iw) / 2, y: by + (bh - ih) / 2, width: iw, height: ih });
        page.pushOperators(popGraphicsState());
      }
    }

    for (const t of p.t) {
      const size = t.s * K;
      const w = t.a === "middle" ? font.widthOfTextAtSize(t.t, size) : 0;
      page.drawText(t.t, { x: t.x * K - w / 2, y: ph - (t.yy ?? t.y) * K, size, font, color: INK });
    }
    for (const o of p.o) {
      page.drawEllipse({ x: o.x * K, y: ph - o.y * K, xScale: o.rx * K, yScale: o.ry * K, borderColor: INK, borderWidth: 1.6 * K });
    }
    for (const c of p.c) {
      page.drawSvgPath(c.d, { x: 0, y: ph, scale: K, borderColor: INK, borderWidth: 2.4 * K });
    }
  }
  return doc.save();
}
