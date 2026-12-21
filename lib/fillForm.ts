/**
 * Web申し込みの受付画面：入力内容を受講申込書の画像の上に書き込む位置を計算する。
 * 座標は申込書画像（910×1286）の上での位置。
 */

export type Page = {
  t: { x: number; y: number; t: string; s: number; a: string; yy?: number }[];
  o: { x: number; y: number; rx: number; ry: number }[];
  c: { x: number; y: number; d: string }[];
};

function splitCity(s: string) {
s = (s || '').trim();
const m = s.match(/^(余市郡|高市郡|四日市市|廿日市市|野々市市)(.*)$/) || s.match(/^(.+?郡)(市.+)$/) || s.match(/^(.+?市)(.*)$/) || s.match(/^(.+?区)(.*)$/) || s.match(/^(.+?郡)(.*)$/);
return m ? { n: m[1].slice(0, -1), k: m[1].slice(-1), r: m[2] } : { n: '', k: '', r: s };
}
export function fillForm(d: any): Page[] {
const A: Page = { t: [], o: [], c: [] }, B: Page = { t: [], o: [], c: [] };
const dy = d.course === 'tama' ? 0 : -4.5;
const T = (p: Page, x: number, y: number, t: any, s = 17, a = 'start', w = 0) => { t = String(t == null ? '' : t); if (!t) return; let n = 0; for (const ch of t) n += /[ -~]/.test(ch) ? 0.56 : 1; if (w && n * s > w) s = Math.max(8, w / n); p.t.push({ x, y, t, s, a }); };
const O = (p: Page, x: number, y: number, rx = 11, ry = 10) => p.o.push({ x, y, rx, ry });
const C = (p: Page, x: number, y: number) => p.c.push({ x, y, d: `M${x - 6} ${y - 1}l5 6 9 -13` });
const han = (s: any) => String(s || '').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/[－ー−‐]/g, '-').trim();
const parts = (s: any): string[] => { s = han(s); if (s.includes('-')) return s.split('-'); const m = s.length === 7 ? [3, 7] : s.length === 11 ? [3, 7, 11] : s.length === 10 ? (/^0[36]/.test(s) ? [2, 6, 10] : [3, 6, 10]) : [s.length]; return m.map((e, i) => s.slice(i ? m[i - 1] : 0, e)); };
T(A, 135, 290 + dy, d.kana, 14, 'start', 315); T(A, 135, 328 + dy, d.name, 24, 'start', 315); T(A, 135, 403 + dy, d.old, 18, 'start', 315);
if (d.subsidy) O(A, 829.5, 290 + dy, 12, 12);
[605, 705, 795].forEach((x, i) => T(A, x, 339 + dy, d.today[i], 18, 'middle'));
[573, 614, 655, 731, 774, 815].forEach((x, i) => T(A, x, 418 + dy, d.term[i], 15, 'middle'));
if (d.era) O(A, d.era === '昭和' ? 135.5 : 163, 448.5 + dy, 10, 11);
[201, 259, 326, 407].forEach((x, i) => T(A, x, 449 + dy, [d.by, d.bm, d.bd, d.age][i], 17, 'middle'));
const addr = (zip: any, pref: string, city: string, rest: string, y: number, yz: number, cx: number) => {
const z = parts(zip); T(A, 205, yz, z[0], 17, 'middle'); T(A, 325, yz, z[1], 17, 'middle');
if (pref) { const k = pref.slice(-1); T(A, 134, y, pref === '北海道' ? '北海' : pref.slice(0, -1), 18, 'start', 98); O(A, /[都府]/.test(k) ? 241 : 260.5, /[都道]/.test(k) ? y - 11 : y + 11, 9.5, 9); }
const c = splitCity(city); T(A, 274, y, c.n, 18, 'start', 124);
if (c.k) O(A, c.k === '区' ? cx + 20 : cx, c.k === '郡' ? y + 11 : y - 10, 9.5, 9);
T(A, 446, y, c.r + (rest || ''), 17, 'start', 392); };
addr(d.zip, d.pref, d.city, d.rest, 519 + dy, 477 + dy, 409);
parts(d.tel).forEach((t, i) => T(A, [232, 355, 478][i], 558 + dy, t, 17, 'middle'));
if (d.corp) { T(A, 535, 599 + dy, d.corp, 18, 'start', 296); addr(d.czip, d.cpref, d.ccity, d.crest, 657 + dy, 589 + dy, 412); parts(d.ctel).forEach((t, i) => T(A, [222, 333, 447][i], 690 + dy, t, 16, 'middle')); parts(d.cfax).forEach((t, i) => T(A, [585, 683, 778][i], 690 + dy, t, 16, 'middle')); }
const g = ({ tama: [[133, 150, 167, 184, 217], [807, 831], 942], c20: [[126, 146, 166, 186, 226], [802, 825], 939], c16: [[126, 146, 166, 186, 226], [791, 815, 838], 939] } as Record<string, [number[], number[], number]>)[d.course];
if (d.agree) g[0].forEach((y) => C(A, 655, y));
if (d.enclosed) g[1].forEach((y) => C(A, 432, y));
if (d.receipt === 'no') C(A, 226, g[2]); if (d.receipt === 'yes') { C(A, 386, g[2]); T(A, 662, g[2], d.receiptName, 15, 'start', 168); }
if (d.course !== 'c16') return [A];
[223, 298, 371].forEach((x, i) => T(B, x, 156, d.today[i], 18, 'middle')); T(B, 556, 154, d.name, 20, 'start', 240);
const sk = d.lic === 'skill', y = sk ? 314 : 445;
if (d.lic) { if (d.lera) O(B, ({ 昭和: 353.5, 平成: 380, 令和: 408 } as Record<string, number>)[d.lera], y, 10, 10.5); [475, 605, 735].forEach((x, i) => T(B, x, y, [d.ly, d.lm, d.ld][i], 17, 'middle'));
if (sk) { T(B, 585, 347, d.lno, 17, 'middle', 390); T(B, 352, 380, d.lorg, 17, 'start', 480); if (d.lkind === '玉掛け') O(B, 435, 412, 32, 12); if (d.lkind === '床上操作式クレーン') O(B, 578, 412, 78, 12); }
else { String(d.lno || '').replace(/\D/g, '').slice(0, 12).split('').forEach((t: string, i: number) => T(B, 395.5 + i * 36.5, 478, t, 17, 'middle')); T(B, 352, 508, String(d.lorg || '').replace(/局$/, ''), 17, 'start', 440); const k = ({ 'クレーン': [396, 28], 'デリック': [481, 28], 'クレーン・デリック': [598, 58], '揚貨装置': [714, 29] } as Record<string, number[]>)[d.lkind]; if (k) O(B, k[0], 538, k[1], 11); } }
return [A, B];
}

/**
 * 入力内容（s）と日程（申込書に書く形 term）から、申込書に書き込む内容を作る。
 * 画面の見本とサーバーで作る PDF の両方で使う。yy は文字の下端（ベースライン）の位置。
 */
export function buildForm(s: Record<string, any>, term: any, n: Date): Page[] {
  const y = (s.era === "昭和" ? 1925 : 1988) + Number(s.by);
  const md = (n.getMonth() + 1) * 100 + n.getDate();
  const age = s.by ? n.getFullYear() - y - (md < Number(s.bm) * 100 + Number(s.bd) ? 1 : 0) : "";
  const pg = fillForm({ ...s, term, today: [n.getFullYear() - 2018, n.getMonth() + 1, n.getDate()], age, enclosed: true, lkind: s.lic === "license" ? s.lkindL : s.lkindS });
  pg.forEach((p) => p.t.forEach((t) => {
    t.yy = t.y + t.s * 0.36;
  }));
  return pg;
}
