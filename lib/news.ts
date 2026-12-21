/** お知らせの記事を取り出す（記事そのものは data/news.ts） */
import { NEWS, type NewsEntry } from "@/data/news";

export type NewsPost = NewsEntry;

/** すべての記事（data/news.ts に書いた順＝新しい順） */
export function getNews(): NewsPost[] {
  return NEWS;
}

export function getNewsPost(slug: string): NewsPost | undefined {
  return NEWS.find((p) => p.slug === slug);
}

/** "2027-01-20" → 2027年1月20日。それ以外（"11/26" など）はそのまま */
export function showDate(d: string) {
  const m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日` : d;
}
