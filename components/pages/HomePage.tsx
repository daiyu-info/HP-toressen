"use client";

import Link from "next/link";
import { useHome } from "@/lib/home";

export default function HomePage({ mitei }: { mitei: { tama: boolean; crane: boolean } }) {
  const v = useHome(mitei);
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
            <a href="#top" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</a>
            <a href="#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</a>
            <a href="#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</a>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <a href="#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</a>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <a href="#news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</a>
            <a href="#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</a>
          </nav>
        </details>
        <nav className="pc" aria-label="メインメニュー" style={{ borderTop: "1px solid #5A7BAA" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", boxSizing: "border-box", padding: "0 6px", display: "flex", flexWrap: "wrap" }}>
            <a href="#top" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</a>
            <a href="#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</a>
            <a href="#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</a>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <a href="#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</a>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <a href="#news" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</a>
            <a href="#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</a>
          </div>
        </nav>
      </header>
      <main>
        <section style={{ background: "#0C2348" }}>
          <h1 style={{ margin: "0", fontSize: "16px" }}>
            <img src="/assets/images/hero.jpg" alt="操縦席からあなたの物語が始まる" style={{ display: "block", width: "100%", maxHeight: "680px", objectFit: "cover" }} />
          </h1>
        </section>
        <section aria-label="講習のご案内" style={{ background: "#FFFFFF", padding: "36px 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "24px 40px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 420px", minWidth: "0" }}>
              <p style={{ margin: "0", fontSize: "clamp(24px, 2.6vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>
                <span style={{ display: "inline-block" }}>建設現場で使う資格を、</span>
                <span style={{ display: "inline-block" }}>堺で取る。</span>
              </p>
              <p style={{ margin: "6px 0 0", fontSize: "17px", lineHeight: "1.7" }}>大阪労働局長登録教習機関（登録第164号）</p>
            </div>
            <div className="btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a href="#course" style={{ background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>講習コースを見る</a>
              <Link href="/yoyaku" style={{ background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>日程を選んで申し込む</Link>
            </div>
          </div>
        </section>
        <section aria-label="よく使うページ" style={{ background: "#EEF2F7", padding: "28px 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "14px" }}>
            <a href="#course" style={{ display: "flex", alignItems: "center", gap: "16px", background: "#FFFFFF", border: "1px solid #C9D1DC", borderBottom: "4px solid #DDAE35", borderRadius: "6px", padding: "18px", color: "#1B2430", textDecoration: "none" }}>
              <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#14407C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                <path d="M24 5v13M24 18a5 5 0 1 1 0 10c-5 0-8 3-8 7a8 8 0 0 0 16 1" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>講習コース</span>
                <span style={{ fontSize: "14px", lineHeight: "1.5" }}>コースごとの料金と時間</span>
              </span>
            </a>
            <a href="#flow" style={{ display: "flex", alignItems: "center", gap: "16px", background: "#FFFFFF", border: "1px solid #C9D1DC", borderBottom: "4px solid #DDAE35", borderRadius: "6px", padding: "18px", color: "#1B2430", textDecoration: "none" }}>
              <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#14407C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                <path d="M8 10h14v10H8zM26 28h14v10H26zM22 15h11v13M28 23l5 5 5-5" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>受講までの流れ</span>
                <span style={{ fontSize: "14px", lineHeight: "1.5" }}>申し込みから当日まで</span>
              </span>
            </a>
            <a href="#download" style={{ display: "flex", alignItems: "center", gap: "16px", background: "#FFFFFF", border: "1px solid #C9D1DC", borderBottom: "4px solid #DDAE35", borderRadius: "6px", padding: "18px", color: "#1B2430", textDecoration: "none" }}>
              <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#14407C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                <path d="M12 5h17l8 8v30H12zM29 5v8h8M24 20v13M18 28l6 6 6-6" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>申込書・書類</span>
                <span style={{ fontSize: "14px", lineHeight: "1.5" }}>PDFとWebフォーム</span>
              </span>
            </a>
            <a href="#access" style={{ display: "flex", alignItems: "center", gap: "16px", background: "#FFFFFF", border: "1px solid #C9D1DC", borderBottom: "4px solid #DDAE35", borderRadius: "6px", padding: "18px", color: "#1B2430", textDecoration: "none" }}>
              <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#14407C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                <path d="M24 43S10 29 10 18a14 14 0 0 1 28 0c0 11-14 25-14 25z" />
                <circle cx="24" cy="18" r="5" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "18px", fontWeight: "900", color: "#14407C" }}>アクセス</span>
                <span style={{ fontSize: "14px", lineHeight: "1.5" }}>堺ICから車で約10分</span>
              </span>
            </a>
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", textAlign: "center", fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: "2.1" }}>
            <p style={{ margin: "0", fontSize: "clamp(22px, 2.6vw, 28px)", fontWeight: "900", color: "#14407C", lineHeight: "1.6" }}>
              <span style={{ display: "inline-block" }}>受講生の物語を、</span>
              <span style={{ display: "inline-block" }}>応援します。</span>
            </p>
            <p style={{ margin: "16px auto 0", maxWidth: "34em" }}>
              これからの日本を創る、安全を創る、そしてあなたのキャリアを創る。
              <br />
              その第一歩に、資格を取得してみませんか。
            </p>
          </div>
        </section>
        <section id="feature" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>トレーニングセンターの特徴</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: "14px" }}>
              <div style={{ background: "#14407C", color: "#FFFFFF", borderTop: "10px solid #DDAE35", borderRadius: "6px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: "#D8E0EA" }}>
                  <img src="/assets/images/f1.jpg" alt="重機の前に並ぶスタッフ" style={{ display: "block", width: "100%", aspectRatio: "5 / 3", objectFit: "cover", borderRadius: "0" }} />
                </div>
                <h3 style={{ margin: "0", padding: "16px 10px 20px", fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: "1.6", textWrap: "balance", fontWeight: "900", textAlign: "center" }}>
                  <span style={{ display: "inline-block" }}>学びやすい、</span>
                  <span style={{ display: "inline-block" }}>集中できる</span>
                  <span style={{ display: "inline-block" }}>講習環境</span>
                </h3>
              </div>
              <div style={{ background: "#14407C", color: "#FFFFFF", borderTop: "10px solid #DDAE35", borderRadius: "6px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: "#D8E0EA" }}>
                  <img src="/assets/images/f2.jpg" alt="講師の中西雄一" style={{ display: "block", width: "100%", aspectRatio: "5 / 3", objectFit: "cover", borderRadius: "0" }} />
                </div>
                <h3 style={{ margin: "0", padding: "16px 10px 20px", fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: "1.6", textWrap: "balance", fontWeight: "900", textAlign: "center" }}>
                  <span style={{ display: "inline-block" }}>ベテラン技術者の</span>
                  <span style={{ display: "inline-block" }}>手厚い技術指導</span>
                </h3>
              </div>
              <div style={{ background: "#14407C", color: "#FFFFFF", borderTop: "10px solid #DDAE35", borderRadius: "6px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: "#D8E0EA" }}>
                  <img src="/assets/images/f3.jpg" alt="大阪府の地図とセンターの場所" style={{ display: "block", width: "100%", aspectRatio: "5 / 3", objectFit: "cover", borderRadius: "0" }} />
                </div>
                <h3 style={{ margin: "0", padding: "16px 10px 20px", fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: "1.6", textWrap: "balance", fontWeight: "900", textAlign: "center" }}>
                  <span style={{ display: "inline-block" }}>大阪労働局の</span>
                  <span style={{ display: "inline-block" }}>登録教習機関</span>
                </h3>
              </div>
              <div style={{ background: "#14407C", color: "#FFFFFF", borderTop: "10px solid #DDAE35", borderRadius: "6px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: "#D8E0EA" }}>
                  <img src="/assets/images/f4.jpg" alt="重機の前で両手を広げるスタッフ" style={{ display: "block", width: "100%", aspectRatio: "5 / 3", objectFit: "cover", borderRadius: "0" }} />
                </div>
                <h3 style={{ margin: "0", padding: "16px 10px 20px", fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: "1.6", textWrap: "balance", fontWeight: "900", textAlign: "center" }}>
                  <span style={{ display: "inline-block" }}>通いやすい</span>
                  <span style={{ display: "inline-block" }}>学科・実技会場</span>
                </h3>
              </div>
            </div>
          </div>
        </section>
        <section id="course" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>講習コース</h2>
              <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>取りたい資格を選んでください。</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div role="tablist" aria-label="講習コース" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "12px" }}>
                <button type="button" role="tab" aria-selected={v.sel_tama} onClick={v.pick_tama} style={{ font: "inherit", cursor: "pointer", textAlign: "left", display: "flex", gap: "14px", alignItems: "center", minHeight: "76px", padding: "10px 16px", borderRadius: "6px", border: "2px solid #14407C", background: v.bg_tama, color: v.fg_tama }}>
                  <span style={{ flex: "none", display: "flex" }}>
                    <svg viewBox="0 0 160 100" width="64" height="40" aria-hidden="true" aria-label="玉掛けのイラスト" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M80 2v14" />
                      <path d="M72 16h16v9h-16z" />
                      <path d="M80 25v9a8 8 0 1 0 8 8" />
                      <path d="M78 50L40 74M82 50l38 24" />
                      <path d="M32 74h96v20h-96z" />
                      <path d="M32 84h96" strokeWidth="1.5" />
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <span style={{ fontSize: "17px", lineHeight: "1.45", fontWeight: "900" }}>玉掛け技能講習</span>
                    <span style={{ fontSize: "15px" }}>19時間・26,000円</span>
                  </span>
                </button>
                <button type="button" role="tab" aria-selected={v.sel_crane} onClick={v.pick_crane} style={{ font: "inherit", cursor: "pointer", textAlign: "left", display: "flex", gap: "14px", alignItems: "center", minHeight: "76px", padding: "10px 16px", borderRadius: "6px", border: "2px solid #14407C", background: v.bg_crane, color: v.fg_crane }}>
                  <span style={{ flex: "none", display: "flex" }}>
                    <svg viewBox="0 0 160 100" width="64" height="40" aria-hidden="true" aria-label="小型移動式クレーンのイラスト" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 78V58l6-14h20v34" />
                      <path d="M18 48h14v10h-18" />
                      <path d="M36 64h106v14H10" />
                      <circle cx="26" cy="86" r="7" />
                      <circle cx="104" cy="86" r="7" />
                      <circle cx="124" cy="86" r="7" />
                      <path d="M44 64v-12h14v12" />
                      <path d="M50 52L138 10" />
                      <path d="M50 58L136 18" strokeWidth="2" />
                      <path d="M138 10v34" />
                      <path d="M134 44h8v6a4 4 0 1 1-4 4" />
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                    <span style={{ fontSize: "17px", lineHeight: "1.45", fontWeight: "900" }}>
                      <span style={{ display: "inline-block" }}>小型移動式クレーン</span>
                      <span style={{ display: "inline-block" }}>運転技能講習</span>
                    </span>
                    <span style={{ fontSize: "15px" }}>16時間・20時間／45,000円〜</span>
                  </span>
                </button>
              </div>
              {v.is_tama && (
                <>
                  <div role="tabpanel" style={{ background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #14407C", borderRadius: "6px", padding: "24px 22px", display: "flex", flexWrap: "wrap", gap: "22px 36px" }}>
                    <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <span style={{ background: v.tama.badgeBg, color: v.tama.badgeFg, alignSelf: "flex-start", fontSize: "14px", fontWeight: "700", padding: "4px 12px", borderRadius: "4px" }}>{v.tama.badge}</span>
                      <h3 style={{ margin: "0", fontSize: "22px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>玉掛け技能講習</h3>
                      <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
                        クレーンなどで荷をつるときの、ワイヤロープの掛け外しができる資格です。
                        <br />
                        つり上げ荷重の制限はありません。
                      </p>
                    </div>
                    <div style={{ flex: "2 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <dl style={{ margin: "0" }}>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>受講料</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>
                            26,000円
                            <br />
                            （テキスト代・税込）
                          </dd>
                        </div>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>時間</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>
                            19時間・3日間
                            <br />
                            （学科12時間・実技7時間）
                          </dd>
                        </div>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>受講資格</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>18歳未満の方も受講できます。修了証は18歳になってからお渡しします</dd>
                        </div>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>外国籍の方</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>
                            日本語理解度チェックテストに合格すると受講できます。母国語の補助教材つきのコースもあります。
                            <Link href="/gaikoku" style={{ color: "#14407C", fontWeight: "700", display: "inline-block" }}>外国籍の方の受講について</Link>
                          </dd>
                        </div>
                      </dl>
                      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.8" }}>
                        ※講習開始後の遅刻・早退・欠席は欠格となります。
                        <br />
                        ※不合格の場合の補講・追試については、
                        <a href="#faq" style={{ color: "#14407C", fontWeight: "700" }}>よくある質問</a>
                        をご覧ください。
                      </p>
                      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
                        {v.tama.mitei && (
                          <>
                            <p style={{ margin: "0", background: "#FFF3CF", borderRadius: "6px", padding: "12px 16px", fontSize: "16px", lineHeight: "1.7", fontWeight: "700" }}>
                              <span style={{ display: "inline-block" }}>次回の日程は、決まり次第、</span>
                              <span style={{ display: "inline-block" }}>ホームページと</span>
                              <span style={{ display: "inline-block" }}>ブログでお知らせします。</span>
                            </p>
                          </>
                        )}
                        {v.tama.open && (
                          <Link href="/yoyaku" style={{ background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>日程を見て申し込む</Link>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.is_crane && (
                <>
                  <div role="tabpanel" style={{ background: "#FFFFFF", border: "1px solid #C9D1DC", borderTop: "6px solid #14407C", borderRadius: "6px", padding: "24px 22px", display: "flex", flexWrap: "wrap", gap: "22px 36px" }}>
                    <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <span style={{ background: v.crane.badgeBg, color: v.crane.badgeFg, alignSelf: "flex-start", fontSize: "14px", fontWeight: "700", padding: "4px 12px", borderRadius: "4px" }}>{v.crane.badge}</span>
                      <h3 style={{ margin: "0", fontSize: "22px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>
                        <span style={{ display: "inline-block" }}>小型移動式クレーン</span>
                        <span style={{ display: "inline-block" }}>運転技能講習</span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>つり上げ荷重1トン以上5トン未満の移動式クレーンを運転できる資格です（道路上の走行を除く）。</p>
                    </div>
                    <div style={{ flex: "2 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <dl style={{ margin: "0" }}>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>開講</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>令和9年の予定</dd>
                        </div>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>標準コース</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>
                            20時間・58,000円
                            <br />
                            （テキスト代・税込）
                          </dd>
                        </div>
                        <div style={{ display: "flex", gap: "12px", padding: "10px 0", borderTop: "1px solid #C9D1DC", fontSize: "16px", lineHeight: "1.6" }}>
                          <dt style={{ flex: "none", width: "5em", fontWeight: "700", color: "#14407C" }}>資格をお持ちの方</dt>
                          <dd style={{ margin: "0", minWidth: "0" }}>
                            16時間・45,000円
                            <br />
                            （テキスト代・税込）
                            <br />
                            玉掛け・床上操作式クレーンの修了証か、クレーンなどの運転士免許が必要です
                          </dd>
                        </div>
                      </dl>
                      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.8" }}>
                        ※講習開始後の遅刻・早退・欠席は欠格となります。
                        <br />
                        ※不合格の場合の補講・追試については、
                        <a href="#faq" style={{ color: "#14407C", fontWeight: "700" }}>よくある質問</a>
                        をご覧ください。
                      </p>
                      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
                        {v.crane.mitei && (
                          <>
                            <p style={{ margin: "0", background: "#FFF3CF", borderRadius: "6px", padding: "12px 16px", fontSize: "16px", lineHeight: "1.7", fontWeight: "700" }}>
                              <span style={{ display: "inline-block" }}>次回の日程は、決まり次第、</span>
                              <span style={{ display: "inline-block" }}>ホームページと</span>
                              <span style={{ display: "inline-block" }}>ブログでお知らせします。</span>
                            </p>
                          </>
                        )}
                        {v.crane.open && (
                          <Link href="/yoyaku" style={{ background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>日程を見て申し込む</Link>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="photos">
              <img src="/assets/images/jun.jpg" alt="実技講習のようす" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "6px" }} />
              <img src="/assets/images/gakka.jpg" alt="学科講習のようす" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "6px" }} />
            </div>
          </div>
        </section>
        <section id="flow" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>受講までの流れ</h2>
            </div>
            <ol style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #C9D1DC" }}>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>1</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>コースと日程を選ぶ</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
                    <Link href="/yoyaku" style={{ color: "#14407C", fontWeight: "700" }}>申し込みページ</Link>
                    でコースを選択すると、日程と空き状況が表示されます。ご不明な点があれば、お電話（072-292-6149）でもご予約いただけます。
                  </p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>2</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>申し込む（原則、受講開始日の1週間前まで）</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
                    Webフォームの場合は、必要事項の入力と証明写真の選択でお申し込みいただけます。申込書の郵送は不要です。
                    <br />
                    郵送の場合は、申込書と証明写真（裏に氏名を記入し、申込書には貼らずに同封）を、受講開始日の1週間前までに届くよう送ってください。
                    <br />
                    1週間前を過ぎていても、空きがあればお申し込みいただけます。その場合は、なるべく早くお申し込みください（郵送の場合は、先にお電話でご連絡ください）。
                  </p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講料を振り込む</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>受講開始日の1週間前までにお振り込みください（振込手数料はお客様のご負担となります）。1週間前を過ぎてからお申し込みの場合は、お申し込み後なるべく早くお振り込みください。ご入金の確認をもって受付完了となります。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>4</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講案内が届く</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>ご入金の確認後にお送りします。講習の時間や持ち物を記載していますので、受講開始日までにご確認ください。</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "18px", padding: "20px 0", borderBottom: "1px solid #C9D1DC" }}>
                <span style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: "#14407C", color: "#FFFFFF", fontSize: "20px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>受講する</h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>
                    決められた日数で、学科と実技を受講していただきます。修了された方には、最終日に修了証をお渡しします。
                    <br />
                    当日は本人確認書類（運転免許証、マイナンバーカード、パスポート、在留カードなど）をお持ちください。
                  </p>
                </div>
              </li>
            </ol>
            <div id="download" style={{ background: "#FFFFFF", border: "2px solid #14407C", borderRadius: "6px", padding: "24px", display: "flex", flexWrap: "wrap", gap: "18px 28px", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ flex: "1 1 300px", minWidth: "0" }}>
                <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>申込書・Webフォーム</h3>
                <p style={{ margin: "6px 0 0", fontSize: "16px", lineHeight: "1.7" }}>Webでは、日程を選んでそのままお申し込みいただけます。郵送でお申し込みの方は、先にお電話で空き状況をご確認ください。</p>
              </div>
              <div className="btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link href="/yoyaku" style={{ background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>Webで申し込む</Link>
                <Link href="/moushikomi" style={{ background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>郵送用の申込書（PDF）</Link>
              </div>
            </div>
          </div>
        </section>
        <section id="subsidy" style={{ background: "#FFFFFF", padding: "clamp(36px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px" }}>
              <div style={{ flex: "0 1 340px", minWidth: "0" }}>
                <div>
                  <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>助成金について</h2>
                  <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "1.8", maxWidth: "46em" }}>
                    従業員に受講させる
                    <br />
                    中小建設事業主の方が対象です。
                  </p>
                </div>
              </div>
              <div style={{ flex: "1 1 600px", minWidth: "0", fontSize: "16px", lineHeight: "1.9" }}>
                <p style={{ margin: "0" }}>
                  受講料を会社が負担し、講習中も賃金を支払うことなどが条件です。
                  <br />
                  条件は年度によって変わるため、最新の内容は厚生労働省のホームページでご確認ください。
                </p>
                <p style={{ margin: "14px 0 0" }}>
                  <Link href="/joseikin" style={{ color: "#14407C", fontWeight: "700", display: "inline-block", padding: "10px 0" }}>助成金の条件・手続きを詳しく見る</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>よくある質問</h2>
            </div>
            <div className="qa">
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>まったくの未経験でも大丈夫ですか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>大丈夫です。未経験の方にもわかりやすい教材を使い、現役の技術者が現場で役立つ技術と知識を教えます。</p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>受講資格はありますか？（女性・18歳未満の方）</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>女性の方も受講できます。18歳未満の方も受講できますが、修了証をお渡しするのは18歳になってからです。</p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>駐車場はありますか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>あります。センターの空いている場所に停めてください。</p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>申し込みと支払いの締切はいつですか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>
                  原則として、お申し込み・お振り込みとも受講開始日の1週間前までです（郵送の場合は、1週間前までに申込書が届くように送ってください）。
                  <br />
                  1週間前を過ぎていても、空きがあればお申し込みいただけます。その場合は、なるべく早くお申し込み・お振り込みください。郵送の場合は、先にお電話でご連絡ください。
                  <br />
                  助成金をご利用の方は、1週間前までにお申し込みください。
                </p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>申し込んだあとにキャンセルできますか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>お客様の都合によるキャンセルの場合、受講料は返金できません。日程をよくご確認のうえ、お申し込みください。</p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>修了試験に合格できなかった場合はどうなりますか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>
                  次のどちらかに当てはまる方は、ご希望により補講と追試（再試験）を1回に限り受けていただけます。
                  <br />
                  ・学科試験が不合格で、全科目の総得点が40％以上の方
                  <br />
                  ・学科試験は合格し、実技試験が不合格の方
                  <br />
                  学科は、1時間以上の補講のあと、または不合格となった翌日から2か月以内に開催する講習で該当科目を受講し直したあとに、再度試験を行います（どちらの方法かは当センターが決めます）。実技は、当日または指定日に1時間以上の補講のあと、再度試験を行います。
                  <br />
                  玉掛け・小型移動式クレーンとも同じです。
                </p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>補講・追試の料金はいくらですか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>
                  補講は、学科1時間3,300円、実技1時間4,400円です。追試は、学科・実技とも1回3,300円です（いずれも税込）。
                  <br />
                  修了証の交付手数料を含み、教材費は含みません。補講・追試を行う日までに、お振り込みまたは現金でお支払いください。
                </p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>修了証はいつもらえますか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>講習の最終日にお渡しします。18歳未満の方は、18歳になってからのお渡しです。</p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>修了証をなくしました。再発行できますか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>当センターで発行した修了証は再発行できます。まずお電話でお問い合わせください。</p>
              </details>
              <details style={{ borderTop: "1px solid #C9D1DC" }}>
                <summary style={{ cursor: "pointer", padding: "18px 4px", fontSize: "17px", lineHeight: "1.6", fontWeight: "700", color: "#14407C" }}>住所や氏名が変わりました。書き換えは必要ですか？</summary>
                <p style={{ margin: "0", padding: "0 4px 20px 32px", fontSize: "16px", lineHeight: "1.9" }}>住所の変更だけなら不要です。氏名が変わった場合は書き換えが必要ですので、ご連絡ください。</p>
              </details>
            </div>
          </div>
        </section>
        <section id="news" style={{ background: "#FFFFFF", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "baseline", justifyContent: "space-between" }}>
              <div>
                <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>お知らせ・講習のようす</h2>
              </div>
              <a href="https://www.sakaitc.com/blog" style={{ color: "#14407C", fontWeight: "700", fontSize: "16px", padding: "10px 0" }}>記事をもっと見る</a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(max(155px, 30%), 1fr))", gap: "20px 14px" }}>
              <a className="card" href="https://www.sakaitc.com/post/玉掛け技能講習の流れ" style={{ display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" }}>
                <img src="/assets/images/b1.jpg" alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
                <div style={{ padding: "12px 12px 16px" }}>
                  <p style={{ margin: "0", fontSize: "14px" }}>11/26</p>
                  <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>玉掛け技能講習の流れ</h3>
                </div>
              </a>
              <a className="card" href="https://www.sakaitc.com/post/11月受講者募集中です" style={{ display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" }}>
                <img src="/assets/images/gaikan.jpg" alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
                <div style={{ padding: "12px 12px 16px" }}>
                  <p style={{ margin: "0", fontSize: "14px" }}>11/6</p>
                  <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>11月受講者募集中です</h3>
                </div>
              </a>
              <a className="card" href="https://www.sakaitc.com/post/ウェルカムボードのデザインを変更しました" style={{ display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" }}>
                <img src="/assets/images/b3.jpg" alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
                <div style={{ padding: "12px 12px 16px" }}>
                  <p style={{ margin: "0", fontSize: "14px" }}>10/15</p>
                  <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>ウェルカムボードのデザインを変更しました</h3>
                </div>
              </a>
              <a className="card" href="https://www.sakaitc.com/post/8月の玉掛け技能講習風景" style={{ display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" }}>
                <img src="/assets/images/gakka.jpg" alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
                <div style={{ padding: "12px 12px 16px" }}>
                  <p style={{ margin: "0", fontSize: "14px" }}>8/24</p>
                  <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>8月の玉掛け技能講習風景</h3>
                </div>
              </a>
              <a className="card" href="https://www.sakaitc.com/post/7月の玉掛け技能講習風景" style={{ display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" }}>
                <img src="/assets/images/jul.jpg" alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
                <div style={{ padding: "12px 12px 16px" }}>
                  <p style={{ margin: "0", fontSize: "14px" }}>8/4</p>
                  <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>7月の玉掛け技能講習風景</h3>
                </div>
              </a>
              <a className="card" href="https://www.sakaitc.com/post/6月の玉掛け講習技能風景" style={{ display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" }}>
                <img src="/assets/images/jun.jpg" alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
                <div style={{ padding: "12px 12px 16px" }}>
                  <p style={{ margin: "0", fontSize: "14px" }}>6/26</p>
                  <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>6月の玉掛け技能講習風景</h3>
                </div>
              </a>
            </div>
          </div>
        </section>
        <section id="access" style={{ background: "#EEF2F7", padding: "clamp(44px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div>
              <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>アクセス・センター概要</h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 40px", alignItems: "flex-start" }}>
              <div style={{ flex: "3 1 460px", minWidth: "0" }}>
                <table className="t" style={{ width: "100%", fontSize: "16px", lineHeight: "1.6", textAlign: "left" }}>
                  <tbody>
                    <tr>
                      <th scope="row" style={{ width: "30%", background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>名称</th>
                      <td style={{ width: "70%", padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>堺トレーニングセンター</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>所在地</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>
                        〒590-0152
                        <br />
                        大阪府堺市南区和田2934-4
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>お車</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>堺ICから車で約10分。駐車場あり</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>バス</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>泉ヶ丘駅からバスで「伏尾」バス停まで約10分</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>TEL / FAX</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>072-292-6149 / 072-320-6149</td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>登録</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>
                        大阪労働局長登録教習機関 第164号
                        <br />
                        （有効期限 令和12年7月29日）
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" style={{ background: "#EEF2F7", color: "#14407C", padding: "14px", fontWeight: "700", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>運営</th>
                      <td style={{ padding: "14px", verticalAlign: "top", borderBottom: "1px solid #C9D1DC" }}>
                        株式会社大雄工業
                        <br />
                        代表取締役 中西 雄一
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ flex: "2 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                <img src="/assets/images/gaikan.jpg" alt="センターの外観" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "6px" }} />
                <a href="https://www.google.com/maps/search/?api=1&query=大阪府堺市南区和田2934-4" style={{ background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>Googleマップで開く</a>
              </div>
            </div>
          </div>
        </section>
        <section id="recruit" style={{ background: "#FFFFFF", padding: "clamp(40px, 5vw, 60px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "20px 40px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>講師・指導員、大募集。</h2>
              </div>
              <p style={{ margin: "0", maxWidth: "44em", fontSize: "16px", lineHeight: "1.9" }}>現場で身につけた技術と安全の知識を、これから資格を取る人に教えませんか。仕事の内容や条件は、お気軽にお問い合わせください。</p>
            </div>
            <div className="btns" style={{ display: "flex" }}>
              <Link href="/toiawase?kind=%E6%B1%82%E4%BA%BA%E5%BF%9C%E5%8B%9F" style={{ background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "52px", padding: "0 24px", boxSizing: "border-box", borderRadius: "4px", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>求人に応募・問い合わせる</Link>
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
