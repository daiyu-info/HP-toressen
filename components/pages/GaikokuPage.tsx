import Link from "next/link";

export default function GaikokuPage() {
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
            <Link href="/gaikoku" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/#news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
          </nav>
        </details>
        <nav className="pc" aria-label="メインメニュー" style={{ borderTop: "1px solid #5A7BAA" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", boxSizing: "border-box", padding: "0 6px", display: "flex", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</Link>
            <Link href="/#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</Link>
            <Link href="/gaikoku" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/#news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
          </div>
        </nav>
      </header>
      <main>
        <section style={{ background: "#14407C", color: "#FFFFFF", padding: "clamp(32px, 5vw, 56px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <Link href="/" style={{ color: "#FFFFFF", fontWeight: "700", alignSelf: "flex-start", padding: "10px 0", fontSize: "15px" }}>ホームに戻る</Link>
            <p style={{ margin: "0", fontSize: "16px", fontWeight: "700", color: "#DDAE35" }}>技能実習・育成就労・特定技能・技術・人文知識・国際業務などで働く方へ</p>
            <h1 style={{ margin: "0", fontSize: "clamp(30px, 4.4vw, 46px)", lineHeight: "1.35", fontWeight: "900" }}>
              <span style={{ display: "inline-block" }}>外国籍の方の</span>
              <span style={{ display: "inline-block" }}>玉掛け技能講習</span>
            </h1>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.8", maxWidth: "42em" }}>外国籍の方は、2つの受講方法からお選びいただけます。どちらも講義は日本語で、受講の前に日本語理解度チェックテストに合格する必要があります。</p>
            <div className="btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
              <a href="tel:0722926149" style={{ background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>電話で問い合わせる 072-292-6149</a>
            </div>
          </div>
        </section>
        <section id="g-choose" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>2つの受け方</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>
                どちらのコースも、お申し込みの前に日本語理解度チェックテストを受けていただきます。
                <br />
                まずはお電話でご連絡ください。
              </p>
            </div>
            <div tabIndex={0} role="region" aria-label="2つの受け方の比べ表" style={{ overflowX: "auto" }}>
              <div style={{ minWidth: "640px" }}>
                <table className="t" style={{ width: "100%", fontSize: "16px", lineHeight: "1.6", textAlign: "left" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: "22%", background: "#14407C", color: "#FFFFFF", padding: "12px 14px", fontWeight: "700" }}></th>
                      <th scope="col" style={{ width: "36%", background: "#14407C", color: "#FFFFFF", padding: "12px 14px", fontWeight: "700" }}>日本語のコース</th>
                      <th scope="col" style={{ width: "42%", background: "#14407C", color: "#FFFFFF", padding: "12px 14px", fontWeight: "700" }}>外国人向けコース（母国語の補助教材つき）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>講義</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>日本語</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>日本語＋母国語の補助テキストと朗読動画</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>対応言語</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>—</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>ベトナム語、インドネシア語、ミャンマー語</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>受講料（税込）</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>26,000円</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>50,000円</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>日程</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>通常の開催日程で受講できます</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>言語ごとの開催です。受講予定の人数と言語をお知らせください。人数がそろい次第、日程を決めます</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>先に受けるテスト</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>日本語講習向け 日本語理解度チェックテスト</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>外国語講習向け 日本語理解度チェックテスト</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>テスト料金（税込・現金）</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>11,000円</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>5,500円（目安：日本語能力試験N4程度）</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>再テスト（税込・現金）</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>1か月以内の再テストは5,500円</td>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>5,500円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>日本語理解度チェックテストは、当センターにて対面で面談とテストを行います。合格された方は、該当するコースにお申し込みいただけます。不合格の場合は、そのコースを受講いただけませんので、再テストをご利用ください。</p>
          </div>
        </section>
        <section id="g-feat" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>外国人向けコースの特長</h2>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <li style={{ flex: "1 1 240px", minWidth: "0", background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #DDAE35", borderRadius: "6px", padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "15px", fontWeight: "900", color: "#14407C" }}>特長 1</span>
                <h3 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>母国語の補助テキスト</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>母国語に訳した補助テキストを、日本語のテキストと照らし合わせながら学習できます。</p>
              </li>
              <li style={{ flex: "1 1 240px", minWidth: "0", background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #DDAE35", borderRadius: "6px", padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "15px", fontWeight: "900", color: "#14407C" }}>特長 2</span>
                <h3 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>母国語の朗読動画</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>講習の内容を母国語で読み上げた動画で、耳からも理解を深められます。</p>
              </li>
              <li style={{ flex: "1 1 240px", minWidth: "0", background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #DDAE35", borderRadius: "6px", padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "15px", fontWeight: "900", color: "#14407C" }}>特長 3</span>
                <h3 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>通訳の手配は不要です</h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>企業様で通訳をご用意いただかなくても、受講いただけます。</p>
              </li>
            </ul>
          </div>
        </section>
        <section id="g-fee" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>外国人向けコースの受講料</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>補助テキスト代を含みます。</p>
            </div>
            <table className="t" style={{ width: "100%", fontSize: "16px", lineHeight: "1.6", textAlign: "left" }}>
              <tbody>
                <tr>
                  <th scope="row" style={{ width: "40%", background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>講習料金</th>
                  <td style={{ width: "60%", padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>23,600円</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>テキスト代</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>2,400円</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>補助テキスト代（母国語）</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>24,000円</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>合計（1名・税込）</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>
                    <strong style={{ fontSize: "20px", color: "#14407C" }}>50,000円</strong>
                  </td>
                </tr>
              </tbody>
            </table>
            <table className="t" style={{ width: "100%", fontSize: "16px", lineHeight: "1.6", textAlign: "left" }}>
              <tbody>
                <tr>
                  <th scope="row" style={{ width: "26%", background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>講習名</th>
                  <td style={{ width: "74%", padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>玉掛け技能講習（外国人向けコース）</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>時間・日数</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>19時間・3日間（続けて受講）</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>対象</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>技能実習・育成就労・特定技能・技術・人文知識・国際業務などで働いている外国籍の方</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>講義</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>日本語（テキストは日本語版）</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>補助教材</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>それぞれの言語に訳した補助テキストと朗読動画</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>取れる資格</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>つり上げ荷重に制限なく、クレーン・移動式クレーン・デリックなどの玉掛け業務ができます</td>
                </tr>
                <tr>
                  <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>会場</th>
                  <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>堺トレーニングセンター（大阪府堺市南区和田2934-4）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section id="g-flow" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>外国人向けコース 受講までの流れ</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>日程は、同じ言語の受講者がある程度集まったときに決めます。Webからの申し込みはできないので、まずはお電話でご連絡ください。</p>
            </div>
            <ol style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #C9D1DC" }}>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>お電話でのお問い合わせ・仮予約</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>受講する人数と、受講する方の母国語、希望の時期をお知らせください。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>日本語理解度チェックテスト</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>外国語講習向けのテストを、当センターで受けていただきます（5,500円・税込・現金）。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>申し込む（受講開始日の1週間前まで）</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>テストの日にお渡しする受講申込書と承諾書に記入して、下の「申し込みに必要なもの」と一緒に郵送してください。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講料を振り込む</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>受講料50,000円（税込）をお振り込みください（振込手数料はお客様負担）。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講する（3日間）</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>日本語の講義を、母国語の補助テキストと朗読動画を併用して受講します。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>6</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>修了証を受け取る</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>学科と実技の修了試験に合格した方に、修了証をお渡しします。</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section id="g-need" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>申し込みに必要なもの</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>受講申込書と承諾書は、日本語理解度チェックテストの日にお渡しします。合格した方は、受講開始日の1週間前までに次の書類を郵送してください。</p>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #C9D1DC" }}>
              <li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>受講申込書（A）外国人向けコース（原本）</span>
                <span style={{ fontSize: "15px", lineHeight: "1.7" }}></span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>証明写真（縦30mm×横24mm）1枚</span>
                <span style={{ fontSize: "15px", lineHeight: "1.7" }}>裏に氏名を書き、貼らずに同封してください。</span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>在留カードのコピー（表と裏）</span>
                <span style={{ fontSize: "15px", lineHeight: "1.7" }}></span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>承諾書（原本）</span>
                <span style={{ fontSize: "15px", lineHeight: "1.7" }}></span>
              </li>
            </ul>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>郵送先：〒590-0152 大阪府堺市南区和田2934-4 堺トレーニングセンター</p>
          </div>
        </section>
        <section id="g-note" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>ご注意</h2>
            </div>
            <ul style={{ margin: "0", paddingLeft: "1.3em", fontSize: "16px", lineHeight: "2" }}>
              <li>法令により、講習が始まってからの遅刻・早退・欠席は欠格となります。お支払いいただいた受講料などは返金できません。</li>
              <li>最低定員に満たない場合は、講習を中止することがあります。</li>
              <li>修了証の名前は、在留カードと同じローマ字の表記になります。カタカナでの表記はできません。</li>
              <li>当日は、本人確認のため、在留カードの原本をお持ちください。</li>
              <li>服装は長袖・長ズボンで、ヘルメットと安全靴をご持参ください。</li>
            </ul>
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
