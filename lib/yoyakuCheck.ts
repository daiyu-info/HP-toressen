/**
 * Web申し込みの入力チェック（画面とサーバーの両方で使う）
 */

/** 申し込みで受け取る項目 */
export const KEYS = ["name", "kana", "old", "era", "by", "bm", "bd", "tel", "mail", "zip", "pref", "city", "rest", "corp", "czip", "cpref", "ccity", "crest", "ctel", "cfax", "lic", "lkindS", "lkindL", "lera", "ly", "lm", "ld", "lno", "lorg", "receipt", "receiptName"] as const;

export const COURSE_KEYS = ["tama", "c20", "c16"] as const;
export type YCourse = (typeof COURSE_KEYS)[number];

/** まだ入力されていない項目の名前（同じ名前は1つにまとめる） */
export function missing(q: Record<string, unknown>, course: string): string[] {
  const need: [string, string][] = [["name", "お名前"], ["kana", "フリガナ"], ["era", "生年月日"], ["by", "生年月日"], ["bm", "生年月日"], ["bd", "生年月日"], ["tel", "電話番号"], ["mail", "メールアドレス"], ["zip", "郵便番号"], ["pref", "都道府県"], ["city", "市区町村"], ["rest", "町名・番地"]];
  if (course === "c16") need.push(["lic", "資格の種類"], [q.lic === "license" ? "lkindL" : "lkindS", "資格の内容"], ["lera", "修了日・取得日"], ["ly", "修了日・取得日"], ["lm", "修了日・取得日"], ["ld", "修了日・取得日"], ["lno", "修了証番号・免許証番号"], ["lorg", "交付した機関"]);
  need.push(["receipt", "領収書の発行"]);
  if (q.receipt === "yes") need.push(["receiptName", "領収書の宛名"]);
  return [...new Set(need.filter(([k]) => !String(q[k] ?? "").trim()).map((x) => x[1]))];
}

/** 受け取った内容から、決まった項目だけを長さを切りそろえて取り出す */
export function clean(q: Record<string, unknown>): Record<string, string> {
  const o: Record<string, string> = {};
  for (const k of KEYS) o[k] = String(q[k] ?? "").trim().slice(0, k === "rest" || k === "crest" ? 120 : 80);
  return o;
}
