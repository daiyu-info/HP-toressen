import Link from "next/link";

export default function TeacherPage() {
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
            <Link href="/teacher" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>お知らせ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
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
            <Link href="/teacher" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>お知らせ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
          </div>
        </nav>
      </header>
      <main>
        <section style={{ background: "#EEF2F7", padding: "clamp(28px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }}>
            <Link href="/" style={{ color: "#14407C", fontWeight: "700", display: "inline-block", padding: "10px 0", fontSize: "15px" }}>ホームに戻る</Link>
            <h1 style={{ margin: "4px 0 0", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>講師紹介</h1>
            <p style={{ margin: "6px 0 0", fontSize: "17px", lineHeight: "1.8" }}>現役の技術者が教えます。わからないことは、何でも気軽に質問してください。</p>
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "clamp(40px, 5vw, 64px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "28px 48px", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 280px", maxWidth: "400px", minWidth: "0" }}>
              <img src="/assets/images/nakanishi.jpg" alt="講師の中西雄一" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "18px" }} />
            </div>
            <div style={{ flex: "2 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
              <div>
                <p style={{ margin: "0", fontSize: "16px", fontWeight: "700" }}>講師</p>
                <h2 style={{ margin: "2px 0 0", fontSize: "clamp(26px, 3vw, 34px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>中西 雄一</h2>
              </div>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "2", maxWidth: "36em" }}>キャッチフレーズは「操縦席からあなたの物語が始まる」です。受講生にとって、ワクワクするような物語になることを願っています。</p>
              <table className="t" style={{ width: "100%", fontSize: "16px", lineHeight: "1.6", textAlign: "left" }}>
                <tbody>
                  <tr>
                    <th scope="row" style={{ width: "28%", background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>所属</th>
                    <td style={{ width: "72%", padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>株式会社大雄工業 代表取締役</td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>業歴</th>
                    <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>建設業（2006年からこの道一筋）</td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>得意な重機</th>
                    <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>バックホウ、クローラー杭打機</td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>保有資格</th>
                    <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>1級土木施工管理技士、1級建築施工管理技士、車両系建設機械、移動式クレーン、玉掛け、職長・安全衛生責任者 ほか</td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>趣味</th>
                    <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>トライアスロン</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section id="contact" style={{ background: "#EEF2F7", color: "#1B2430", borderTop: "1px solid #C9D1DC", padding: "28px 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "14px 32px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 420px", minWidth: "0" }}>
              <h2 style={{ margin: "0", fontSize: "18px", lineHeight: "1.5", fontWeight: "700", color: "#14407C" }}>お問い合わせ</h2>
              <p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "1.7" }}>
                ご不明な点は、お問い合わせフォームまたはお電話（
                <a href="tel:0722926149" style={{ color: "#1B2430" }}>072-292-6149</a>
                ）にてお気軽にお問い合わせください。
              </p>
            </div>
            <div className="btns" style={{ display: "flex" }}>
              <Link href="/toiawase" style={{ background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>お問い合わせフォーム</Link>
            </div>
          </div>
        </section>
      </main>
      <footer style={{ background: "#0C1B34", color: "#FFFFFF", padding: "32px 0" }}>
        <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", fontSize: "14px", lineHeight: "1.8" }}>
          <div>
            堺トレーニングセンター（運営：株式会社大雄工業）
            <br />
            〒590-0152 大阪府堺市南区和田2934-4
            <br />
            TEL{" "}
            <a href="tel:0722926149" style={{ color: "#FFFFFF", fontWeight: "700" }}>072-292-6149</a>
          </div>
          <div>
            <a href="https://www.daiyuindustry.jp/" target="_blank" rel="noopener" style={{ display: "inline-block", background: "#FFFFFF", borderRadius: "6px", padding: "10px 14px", lineHeight: "0" }}>
              <img src="/assets/images/daiyu_logo.png" alt="株式会社大雄工業のサイトへ" width="282" height="44" style={{ display: "block", width: "282px", maxWidth: "100%", height: "auto" }} />
            </a>
            <div style={{ marginTop: "8px" }}>© 堺トレーニングセンター</div>
          </div>
        </div>
      </footer>
      <div className="sp" style={{ position: "sticky", bottom: "0", zIndex: "5", gap: "1px", background: "#FFFFFF", borderTop: "1px solid #FFFFFF" }}>
        <Link href="/toiawase" style={{ flex: "1", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#14407C", color: "#FFFFFF", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>お問い合わせ</Link>
        <Link href="/yoyaku" style={{ flex: "1", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#DDAE35", color: "#14407C", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>受講を申し込む</Link>
      </div>
    </div>
    </>
  );
}
