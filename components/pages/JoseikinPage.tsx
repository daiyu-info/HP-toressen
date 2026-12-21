import Link from "next/link";

export default function JoseikinPage() {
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
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>お申込みの流れ</Link>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
          </nav>
        </details>
        <nav className="pc" aria-label="メインメニュー" style={{ borderTop: "1px solid #5A7BAA" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", boxSizing: "border-box", padding: "0 6px", display: "flex", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>お申込みの流れ</Link>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
          </div>
        </nav>
      </header>
      <main>
        <section style={{ background: "#EEF2F7", padding: "clamp(28px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link href="/" style={{ color: "#14407C", fontWeight: "700", alignSelf: "flex-start", padding: "10px 0", fontSize: "15px" }}>ホームに戻る</Link>
            <h1 style={{ margin: "0", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>助成金について</h1>
            <p style={{ margin: "0", maxWidth: "46em", fontSize: "17px", lineHeight: "1.8" }}>
              ご利用可能な助成金制度があります。
              <br />
              お客様が助成金対象かどうかご確認の上、活用してください。
            </p>
          </div>
        </section>
        <section id="j-cond" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>受給対象となる条件</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>下記の条件を満たしている「中小建設事業主」</p>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #C9D1DC" }}>
              <li style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.7" }}>
                <span style={{ flex: "none", fontWeight: "900", color: "#14407C" }}>①</span>
                <span>「建設業の雇用保険料率」の適用を受ける建設業の事業主</span>
              </li>
              <li style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.7" }}>
                <span style={{ flex: "none", fontWeight: "900", color: "#14407C" }}>②</span>
                <span>従業員の人数が300人以下または資本金3億円以下の事業主</span>
              </li>
              <li style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.7" }}>
                <span style={{ flex: "none", fontWeight: "900", color: "#14407C" }}>③</span>
                <span>受講料を事業者負担とする事</span>
              </li>
              <li style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.7" }}>
                <span style={{ flex: "none", fontWeight: "900", color: "#14407C" }}>④</span>
                <span>受講生が雇用保険被保険者である事</span>
              </li>
              <li style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.7" }}>
                <span style={{ flex: "none", fontWeight: "900", color: "#14407C" }}>⑤</span>
                <span>受講生に受講期間中に賃金を支払う事</span>
              </li>
            </ul>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.8" }}>
              ※年度によって変更になる場合が御座います。詳しくは
              <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000201717_00006.html" target="_blank" rel="noopener" style={{ color: "#14407C", fontWeight: "700" }}>厚生労働省ホームページ</a>
              をご確認下さい。
            </p>
          </div>
        </section>
        <section id="j-flow" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>申込み・手続き方法</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>助成金の申請は、受講者を雇用している事業者様が行います。</p>
            </div>
            <ol style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #C9D1DC" }}>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講申込書を提出</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 8px", alignItems: "center" }}>
                    <span style={{ background: "#FFFFFF", color: "#14407C", border: "1px solid #14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>助成金申請事業者</span>
                    <svg aria-label="から" role="img" width="22" height="14" viewBox="0 0 22 14" style={{ flex: "none" }}>
                      <path d="M1 7h18M13 1l6 6-6 6" fill="none" stroke="#14407C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ background: "#14407C", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>堺トレーニングセンター</span>
                  </div>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>受講申込書の「助成金利用」の確認項目に○をつけて、講習の1週間前までにお申し込みください。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>申請時に必要な書類をお渡し</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 8px", alignItems: "center" }}>
                    <span style={{ background: "#14407C", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>堺トレーニングセンター</span>
                    <svg aria-label="から" role="img" width="22" height="14" viewBox="0 0 22 14" style={{ flex: "none" }}>
                      <path d="M1 7h18M13 1l6 6-6 6" fill="none" stroke="#14407C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ background: "#FFFFFF", color: "#14407C", border: "1px solid #14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>助成金申請事業者</span>
                  </div>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>受講後、後日郵送にてお渡しします。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>申請書類を提出</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 8px", alignItems: "center" }}>
                    <span style={{ background: "#FFFFFF", color: "#14407C", border: "1px solid #14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>助成金申請事業者</span>
                    <svg aria-label="から" role="img" width="22" height="14" viewBox="0 0 22 14" style={{ flex: "none" }}>
                      <path d="M1 7h18M13 1l6 6-6 6" fill="none" stroke="#14407C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ background: "#FFFFFF", color: "#14407C", border: "1px solid #14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>大阪労働局（厚生労働省）</span>
                  </div>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>助成金の振込</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 8px", alignItems: "center" }}>
                    <span style={{ background: "#FFFFFF", color: "#14407C", border: "1px solid #14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>大阪労働局（厚生労働省）</span>
                    <svg aria-label="から" role="img" width="22" height="14" viewBox="0 0 22 14" style={{ flex: "none" }}>
                      <path d="M1 7h18M13 1l6 6-6 6" fill="none" stroke="#14407C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ background: "#FFFFFF", color: "#14407C", border: "1px solid #14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>助成金申請事業者</span>
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section id="j-kousei" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>助成金の構成</h2>
            </div>
            <div className="kousei" style={{ display: "flex", flexWrap: "wrap", gap: "12px 16px", alignItems: "stretch" }}>
              <div style={{ flex: "1 1 180px", minWidth: "0", background: "#14407C", color: "#FFFFFF", borderRadius: "6px", padding: "22px 12px", textAlign: "center", fontSize: "20px", fontWeight: "900", letterSpacing: "0.06em" }}>経費 助成金</div>
              <span aria-hidden="true" style={{ flex: "none", fontSize: "32px", fontWeight: "900", color: "#14407C", alignSelf: "center" }}>＋</span>
              <div style={{ flex: "1 1 180px", minWidth: "0", background: "#14407C", color: "#FFFFFF", borderRadius: "6px", padding: "22px 12px", textAlign: "center", fontSize: "20px", fontWeight: "900", letterSpacing: "0.06em" }}>賃金 助成金</div>
              <span aria-hidden="true" style={{ flex: "none", fontSize: "32px", fontWeight: "900", color: "#14407C", alignSelf: "center" }}>＝</span>
              <div style={{ flex: "1 1 180px", minWidth: "0", background: "#14407C", color: "#FFFFFF", borderRadius: "6px", padding: "22px 12px", textAlign: "center", fontSize: "20px", fontWeight: "900", letterSpacing: "0.06em" }}>合計 助成金</div>
            </div>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.8" }}>
              ※年度によって変更になる場合が御座います。詳しくは
              <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000201717_00006.html" target="_blank" rel="noopener" style={{ color: "#14407C", fontWeight: "700" }}>厚生労働省ホームページ</a>
              をご確認下さい。
            </p>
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
