import Link from "next/link";

export default function MoushikomiPage() {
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
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>お知らせ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
          </div>
        </nav>
      </header>
      <main>
        <section style={{ background: "#EEF2F7", padding: "clamp(28px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <Link href="/" style={{ color: "#14407C", fontWeight: "700", alignSelf: "flex-start", padding: "10px 0", fontSize: "15px" }}>ホームに戻る</Link>
            <h1 style={{ margin: "0", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>受講申込書</h1>
            <p style={{ margin: "0", maxWidth: "46em", fontSize: "17px", lineHeight: "1.8" }}>
              郵送で申し込む方は、ここから申込書を印刷してください。
              <br />
              Webなら日程を選んでそのまま入力でき、申込書の郵送も要りません。
            </p>
            <div className="btns" style={{ display: "flex" }}>
              <Link href="/yoyaku" style={{ background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>Webで申し込む</Link>
            </div>
          </div>
        </section>
        <section id="m-dl" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>申込書をダウンロード</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>
                受けるコースの申込書を選んでください。
                <br />
                コースの内容は、
                <Link href="/" style={{ color: "#14407C", fontWeight: "700" }}>トップページの「講習コース」</Link>
                で確認できます。
              </p>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #14407C", borderRadius: "6px", padding: "20px 22px 4px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", paddingBottom: "14px" }}>
                <h3 style={{ margin: "0", fontSize: "22px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>玉掛け技能講習</h3>
              </div>
              <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
                <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px", alignItems: "center", justifyContent: "space-between", padding: "18px 0", borderTop: "1px solid #C9D1DC" }}>
                  <div style={{ flex: "1 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>標準コース</span>
                    <span style={{ fontSize: "16px" }}>19時間・26,000円（テキスト代・税込）</span>
                  </div>
                  <div className="btns" style={{ display: "flex" }}>
                    <a href="/assets/pdf/%E5%8F%97%E8%AC%9B%E7%94%B3%E8%BE%BC%E6%9B%B8_%E7%8E%89%E6%8E%9B%E3%81%9119H.pdf" target="_blank" rel="noopener" style={{ background: "#14407C", color: "#FFFFFF", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 22px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none", whiteSpace: "nowrap" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                        <path d="M12 5h17l8 8v30H12zM29 5v8h8M24 20v13M18 28l6 6 6-6" />
                      </svg>
                      申込書（PDF）
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #14407C", borderRadius: "6px", padding: "20px 22px 4px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", paddingBottom: "14px" }}>
                <h3 style={{ margin: "0", fontSize: "22px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>小型移動式クレーン運転技能講習</h3>
                <span style={{ background: "#DDAE35", color: "#14407C", fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "4px", whiteSpace: "nowrap" }}>令和9年 開講予定</span>
              </div>
              <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
                <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px", alignItems: "center", justifyContent: "space-between", padding: "18px 0", borderTop: "1px solid #C9D1DC" }}>
                  <div style={{ flex: "1 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>標準コース</span>
                    <span style={{ fontSize: "16px" }}>20時間・58,000円（テキスト代・税込）</span>
                  </div>
                  <div className="btns" style={{ display: "flex" }}>
                    <a href="/assets/pdf/%E5%8F%97%E8%AC%9B%E7%94%B3%E8%BE%BC%E6%9B%B8_%E5%B0%8F%E5%9E%8B%E7%A7%BB%E5%8B%95%E5%BC%8F%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%B320H.pdf" target="_blank" rel="noopener" style={{ background: "#14407C", color: "#FFFFFF", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 22px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none", whiteSpace: "nowrap" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                        <path d="M12 5h17l8 8v30H12zM29 5v8h8M24 20v13M18 28l6 6 6-6" />
                      </svg>
                      申込書（PDF）
                    </a>
                  </div>
                </li>
                <li style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px", alignItems: "center", justifyContent: "space-between", padding: "18px 0", borderTop: "1px solid #C9D1DC" }}>
                  <div style={{ flex: "1 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>資格をお持ちの方</span>
                    <span style={{ fontSize: "16px" }}>16時間・45,000円（テキスト代・税込）</span>
                    <span style={{ fontSize: "15px", lineHeight: "1.6" }}>申込書が2枚（A・B）あります。両方を印刷してください。</span>
                  </div>
                  <div className="btns" style={{ display: "flex" }}>
                    <a href="/assets/pdf/%E5%8F%97%E8%AC%9B%E7%94%B3%E8%BE%BC%E6%9B%B8_%E5%B0%8F%E5%9E%8B%E7%A7%BB%E5%8B%95%E5%BC%8F%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%B316H.pdf" target="_blank" rel="noopener" style={{ background: "#14407C", color: "#FFFFFF", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 22px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none", whiteSpace: "nowrap" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                        <path d="M12 5h17l8 8v30H12zM29 5v8h8M24 20v13M18 28l6 6 6-6" />
                      </svg>
                      申込書（PDF）
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
              外国人向けコースの申込書は、日本語理解度チェックテストの日にお渡しします。くわしくは
              <Link href="/gaikoku" style={{ color: "#14407C", fontWeight: "700", display: "inline-block" }}>外国籍の方の受講について</Link>
              をご覧ください。
            </p>
          </div>
        </section>
        <section id="m-flow" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>郵送で申し込むときの流れ</h2>
            </div>
            <ol style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #C9D1DC" }}>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>お電話で空きを確認する</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
                    お申し込みの行き違いを防ぐため、申込書を送る前にお電話（
                    <a href="tel:0722926149" style={{ color: "#14407C", fontWeight: "700" }}>072-292-6149</a>
                    ）で、ご希望の日程に空きがあるかご確認ください。
                  </p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>申込書に記入し、証明写真を用意する</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>申込書は黒のボールペンで記入してください。</p>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>証明写真（縦30mm×横24mm）を1枚用意し、裏に氏名を書いてください。<strong style={{ color: "#14407C" }}>写真は申込書に貼らずに</strong>、申込書と一緒に封筒に入れてください。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>郵送する（原則、受講開始日の1週間前までに届くように）</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>申込書と証明写真（貼らずに同封）を、下記あてに郵送してください。1週間前を過ぎている場合も、空きがあればお申し込みいただけます。お電話でご連絡のうえ、なるべく早く送ってください。</p>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>〒590-0152 大阪府堺市南区和田2934-4　堺トレーニングセンター 宛</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講料を振り込む（原則、受講開始日の1週間前まで）</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
                    関西みらい銀行 深井支店（普通）0119776　カ）ダイユウコウギョウ
                    <br />
                    振込手数料はお客様のご負担です。振込先は申込書にも書いてあります。
                    <br />
                    1週間前を過ぎてからお申し込みの場合は、なるべく早くお振り込みください。
                  </p>
                </div>
              </li>
            </ol>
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
