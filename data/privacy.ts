/**
 * 個人情報保護方針（/privacy）の設定
 *
 * PRIVACY_READY を true にすると、次のようになります。
 *   - /privacy のページを公開する（false のあいだは /privacy?preview=1 でだけ見られる下書き）
 *   - 全ページのいちばん下（フッター）にリンクを出す
 *   - Web申し込みに「個人情報保護方針を確認し、同意します。」の同意欄を足す
 *   - お問い合わせフォームの同意欄を「個人情報保護方針に同意します。」にして、ページへリンクする
 * 下の制定日を公開する日に書き換えてから true にしてください。
 * Web申し込みを本当に受け付ける（data/yoyaku.ts の ACCEPT_WEB）のは、これが true のときだけです。
 */
export const PRIVACY_READY = false;

/** 制定日（ホームページに載せる日。今は仮に令和8年12月22日。あとから変えてよい） */
export const PRIVACY_DATE = "令和8年12月22日";
