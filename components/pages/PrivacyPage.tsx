import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { PRIVACY_DATE } from "@/data/privacy";
import InstagramMenuLink from "@/components/InstagramLink";

/** 1〜6 の項目（7 お問い合わせ窓口・8 改定は下に直接書く） */
const SECTIONS: { title: string; lead?: string; items?: string[]; after?: string }[] = [
  {
    title: "取得する個人情報",
    lead: "当社は、受講のお申し込み、お問い合わせ及び求人へのご応募に際し、以下の個人情報を適正な手段により取得します。",
    items: ["氏名、フリガナ、生年月日、住所、電話番号、メールアドレス及び勤務先名", "証明写真", "技能講習修了証、免許証等の写し", "在留カードの写し", "お問い合わせ及びご応募の内容"],
  },
  {
    title: "利用目的",
    lead: "当社は、取得した個人情報を、以下の目的の達成に必要な範囲内で利用します。",
    items: [
      "受講のお申し込みの受付並びに受講料及び講習日程等に関するご連絡",
      "講習の実施及び本人確認",
      "修了試験の実施並びに修了証の交付、再交付及び書替え",
      "登録教習機関として法令に基づき作成及び保存が義務付けられた帳簿等の作成及び保存並びに労働局への報告",
      "助成金の申請に必要な書類の作成",
      "お問い合わせへの回答",
      "求人へのご応募に係る選考及びご連絡",
    ],
  },
  {
    title: "第三者提供",
    lead: "当社は、次に掲げる場合を除き、あらかじめご本人の同意を得ることなく、個人情報を第三者に提供しません。",
    items: [
      "法令に基づく場合",
      "人の生命、身体又は財産の保護のために必要がある場合であって、ご本人の同意を得ることが困難であるとき",
      "国の機関若しくは地方公共団体又はその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、ご本人の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがあるとき",
    ],
    after: "なお、事業主を通じて受講のお申し込みをいただいた場合には、受講状況及び修了の有無を当該事業主に通知することがあります。",
  },
  {
    title: "業務の委託",
    lead: "当社は、利用目的の達成に必要な範囲内において、個人情報の取扱いの全部又は一部を外部に委託することがあります。この場合、当社は、委託先に対し必要かつ適切な監督を行います。",
  },
  {
    title: "安全管理措置",
    lead: "当社は、取り扱う個人情報の漏えい、滅失又は毀損の防止その他の安全管理のために、必要かつ適切な措置を講じます。また、利用目的の達成に必要がなくなった個人情報は、法令で定められた保存期間の経過後、遅滞なく適切な方法により消去又は廃棄します。",
  },
  {
    title: "保有個人データの開示等の請求",
    lead: "当社は、ご本人から保有個人データの利用目的の通知、開示、訂正、追加若しくは削除、利用の停止若しくは消去又は第三者への提供の停止の請求があった場合には、ご本人であることを確認のうえ、法令に従い遅滞なく対応します。ただし、法令により保存が義務付けられている情報については、ご請求に応じられない場合があります。",
  },
];

export default function PrivacyPage({ draft = false }: { draft?: boolean }) {
  return (
    <>
    <div id="top" style={{ background: "#FFFFFF", color: "#1B2430", fontFamily: "'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif", overflowWrap: "anywhere" }}>
      <header style={{ background: "#14407C", color: "#FFFFFF" }}>
        <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", paddingTop: "14px", paddingBottom: "14px", display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "0 1 440px", minWidth: "min(100%, 320px)", display: "flex", gap: "12px 16px", alignItems: "center" }}>
            <img src="/assets/images/logo.png" alt="堺トレーニングセンター" style={{ display: "block", flex: "0 1 200px", width: "200px", minWidth: "0", height: "auto" }} />
            <img src="/assets/images/kanban.png" alt="資格の受付 堺建設機械教習所" style={{ display: "block", flex: "0 1 180px", width: "180px", minWidth: "0", height: "auto" }} />
          </div>
        </div>
        <details className="menu sp" style={{ flexDirection: "column", borderTop: "1px solid #5A7BAA" }}>
          <summary style={{ cursor: "pointer", minHeight: "52px", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", fontSize: "17px", fontWeight: "700" }}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DDAE35" strokeWidth="3" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
            メニュー
          </summary>
          <nav aria-label="スマホ用メニュー" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: "0 6px 12px" }}>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</Link>
            <Link href="/#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</Link>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/#news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
            <InstagramMenuLink />
          </nav>
        </details>
        <nav className="pc" aria-label="メインメニュー" style={{ borderTop: "1px solid #5A7BAA" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", boxSizing: "border-box", padding: "0 6px", display: "flex", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</Link>
            <Link href="/#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</Link>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/#news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
            <InstagramMenuLink pc />
          </div>
        </nav>
      </header>
      <main>
        {draft && (
          <div role="note" style={{ background: "#FFF3CF", fontSize: "15px", lineHeight: "1.6", padding: "10px 20px", textAlign: "center" }}>
            公開前の下書きです。data/privacy.ts の制定日を公開する日にして、PRIVACY_READY を true にすると公開されます。
          </div>
        )}
        <section style={{ background: "#EEF2F7", padding: "clamp(28px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }}>
            <Link href="/" style={{ color: "#14407C", fontWeight: "700", display: "inline-block", padding: "10px 0", fontSize: "15px" }}>ホームに戻る</Link>
            <h1 style={{ margin: "4px 0 0", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>個人情報保護方針</h1>
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "clamp(32px, 5vw, 56px) 0" }}>
          <div style={{ width: "100%", maxWidth: "860px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px", fontSize: "16px", lineHeight: "1.9" }}>
            <p style={{ margin: 0 }}>
              株式会社大雄工業（以下「当社」といいます。）は、当社が運営する堺トレーニングセンターにおける技能講習等の業務において取り扱う個人情報について、個人情報の保護に関する法律（以下「個人情報保護法」といいます。）その他の関係法令及びガイドラインを遵守し、以下のとおり適正に取り扱います。
            </p>
            {SECTIONS.map((sec, i) => (
              <section key={sec.title} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 style={{ margin: 0, fontSize: "20px", lineHeight: "1.5", fontWeight: 900, color: "#14407C" }}>{i + 1}. {sec.title}</h2>
                {sec.lead && <p style={{ margin: 0 }}>{sec.lead}</p>}
                {sec.items && (
                  <ol style={{ margin: 0, paddingLeft: "3.2em", listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
                    {sec.items.map((it, j) => (
                      <li key={j} style={{ textIndent: "-2.4em" }}>（{j + 1}）{it}</li>
                    ))}
                  </ol>
                )}
                {sec.after && <p style={{ margin: 0 }}>{sec.after}</p>}
              </section>
            ))}
            <section style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2 style={{ margin: 0, fontSize: "20px", lineHeight: "1.5", fontWeight: 900, color: "#14407C" }}>7. お問い合わせ窓口</h2>
              <p style={{ margin: 0 }}>個人情報の取扱いに関するお問い合わせ、苦情及びご相談は、下記の窓口までご連絡ください。</p>
              <dl style={{ margin: 0, background: "#EEF2F7", borderRadius: "6px", padding: "14px 18px", display: "grid", gridTemplateColumns: "auto 1fr", gap: "2px 20px" }}>
                <dt style={{ fontWeight: 700 }}>事業者名</dt><dd style={{ margin: 0 }}>株式会社大雄工業</dd>
                <dt style={{ fontWeight: 700 }}>代表者</dt><dd style={{ margin: 0 }}>代表取締役　中西 雄一</dd>
                <dt style={{ fontWeight: 700 }}>所在地</dt><dd style={{ margin: 0 }}>〒590-0152 大阪府堺市南区和田2934-4</dd>
                <dt style={{ fontWeight: 700 }}>窓口</dt><dd style={{ margin: 0 }}>堺トレーニングセンター</dd>
                <dt style={{ fontWeight: 700 }}>電話</dt><dd style={{ margin: 0 }}><a href="tel:0722926149">072-292-6149</a></dd>
              </dl>
            </section>
            <section style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2 style={{ margin: 0, fontSize: "20px", lineHeight: "1.5", fontWeight: 900, color: "#14407C" }}>8. 本方針の改定</h2>
              <p style={{ margin: 0 }}>当社は、法令の改正その他必要に応じて、本方針を改定することがあります。改定後の本方針は、本ページに掲載した時点から効力を生じるものとします。</p>
            </section>
            <p style={{ margin: 0, textAlign: "right" }}>
              制定日：{PRIVACY_DATE}
              <br />
              株式会社大雄工業
              <br />
              代表取締役　中西 雄一
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <div className="sp" style={{ position: "sticky", bottom: "0", zIndex: "5", gap: "1px", background: "#FFFFFF", borderTop: "1px solid #FFFFFF" }}>
        <Link href="/toiawase" style={{ flex: "1", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#14407C", color: "#FFFFFF", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>お問い合わせ</Link>
        <Link href="/yoyaku" style={{ flex: "1", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#DDAE35", color: "#14407C", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>受講を申し込む</Link>
      </div>
    </div>
    </>
  );
}
