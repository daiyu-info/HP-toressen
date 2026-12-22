/**
 * Web申し込みの受け付けの設定
 *
 * ACCEPT_WEB を true にすると、Web申し込みを本当に受け付けて予約台帳（/kanri）に保存します。
 * （個人情報保護方針のページ〈data/privacy.ts の PRIVACY_READY〉ができていないと、true にしても受け付けません）
 * （予約台帳のデータベースがつながっていないときは、true でも見本のままです）
 * 個人情報保護方針のページができてから true にしてください。
 */
export const ACCEPT_WEB = false;

/**
 * 申し込んだ方へ確認メールを送れるようになったら true にします。
 * false のあいだは、受付画面で「メールでお送りしました」とは書かず、画面を控えに残すよう案内します。
 */
export const MAIL_READY = false;
