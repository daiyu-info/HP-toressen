/**
 * ブログ（記事）。トップの「お知らせ・講習のようす」と、ブログの一覧 /blog に出る
 *
 * ■ 記事の足し方：下の NEWS のいちばん上に1件足す（新しい記事が上）
 *   - slug  : 記事のアドレス（/blog/◯◯）。半角の英数字とハイフンで、ほかの記事と重ならないもの
 *   - date  : 日付 "2027-01-20"（年がわからない古い記事は "11/26" のように書いてもよい）
 *   - title : 題名
 *   - image : 一覧と記事の上に出す写真（public/assets/images に置いたもの）
 *   - body  : 本文。段落ごとに1つの文字列。[] にすると記事のページは作らず、一覧に写真・日付・題名だけ出す
 *
 * ※ 先々は、広報の方が管理画面（microCMS など）から書けるようにする予定です。
 */
export type NewsEntry = {
  slug: string;
  date: string;
  title: string;
  image: string;
  body: string[];
};

// ※ 下の6件は今のホームページ（sakaitc.com）のブログから題名・日付・写真だけを移したもの（本文なし）。
export const NEWS: NewsEntry[] = [
  { slug: "tamakake-nagare", date: "11/26", title: "玉掛け技能講習の流れ", image: "/assets/images/b1.jpg", body: [] },
  { slug: "boshu-11", date: "11/6", title: "11月受講者募集中です", image: "/assets/images/gaikan.jpg", body: [] },
  { slug: "welcome-board", date: "10/15", title: "ウェルカムボードのデザインを変更しました", image: "/assets/images/b3.jpg", body: [] },
  { slug: "koshu-08", date: "8/24", title: "8月の玉掛け技能講習風景", image: "/assets/images/gakka.jpg", body: [] },
  { slug: "koshu-07", date: "8/4", title: "7月の玉掛け技能講習風景", image: "/assets/images/jul.jpg", body: [] },
  { slug: "koshu-06", date: "6/26", title: "6月の玉掛け技能講習風景", image: "/assets/images/jun.jpg", body: [] },
];
