/** お知らせの記事を取り出す（記事そのものは data/news.ts） */
import { NEWS, type NewsEntry } from "@/data/news";

export type NewsPost = NewsEntry;

/** すべての記事（data/news.ts に書いた順＝新しい順） */
export function getNews(): NewsPost[] {
  return NEWS;
}

/** 本文のある記事か（本文のない記事は、記事のページを作らず一覧のカードだけ出す） */
export function hasBody(p: NewsPost) {
  return p.body.length > 0;
}

/** 記事のページがある記事を1件 */
export function getNewsPost(slug: string): NewsPost | undefined {
  return NEWS.find((p) => p.slug === slug && hasBody(p));
}

/** "2027-01-20" → 2027年1月20日。それ以外（"11/26" など）はそのまま */
export function showDate(d: string) {
  const m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日` : d;
}
