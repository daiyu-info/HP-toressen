"use client";

import Link from "next/link";
import { useToiawase } from "@/lib/toiawase";

export default function ToiawasePage({ kind = "" }: { kind?: string }) {
  const v = useToiawase(kind);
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
          </div>
        </nav>
      </header>
      <main>
        <div style={{ background: "#FFF3CF", textAlign: "center", fontSize: "14px", padding: "8px 12px" }}>見本の画面です。入力した内容はどこにも送られません。</div>
        <section style={{ background: "#EEF2F7", padding: "clamp(28px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link href="/" style={{ color: "#14407C", fontWeight: "700", alignSelf: "flex-start", padding: "10px 0", fontSize: "15px" }}>ホームに戻る</Link>
            <h1 style={{ margin: "0", fontSize: "clamp(28px, 4vw, 40px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>お問い合わせ</h1>
            <p style={{ margin: "0", maxWidth: "46em", fontSize: "17px", lineHeight: "1.8" }}>
              ご不明な点は、下のフォームからお問い合わせください。
              <br />
              求人への応募も、このフォームから受け付けています。
            </p>
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "clamp(36px, 5vw, 56px) 0" }}>
          <div style={{ width: "100%", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", maxWidth: "880px", display: "flex", flexDirection: "column", gap: "22px" }}>
            {v.notSent && (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="t_kind" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      お問い合わせの種類
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <select id="t_kind" value={v.kind} onChange={v.set_kind} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                      <option value="">選んでください</option>
                      <option value="講習について">講習について</option>
                      <option value="助成金について">助成金について</option>
                      <option value="求人応募">求人応募</option>
                      <option value="その他">その他</option>
                    </select>
                  </div>
                  {v.isKyujin && (
                    <>
                      <div style={{ gridColumn: "1 / -1", background: "#EEF2F7", borderRadius: "6px", padding: "18px 18px 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                        <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "900", color: "#14407C" }}>求人応募の方へ</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            <label htmlFor="t_age" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                              年齢
                              <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                            </label>
                            <input id="t_age" type="text" inputMode="numeric" value={v.age} onChange={v.set_age} placeholder="例：45" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            <label htmlFor="t_years" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                              実務経験の年数
                              <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                            </label>
                            <input id="t_years" type="text" value={v.years} onChange={v.set_years} placeholder="例：20年" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                          </div>
                        </div>
                        <fieldset style={{ margin: "0", padding: "0", border: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
                          <legend style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", padding: "0 0 6px" }}>
                            保有資格（あてはまるものすべて）
                            <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                          </legend>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "0 20px" }}>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q0} onChange={v.chk_q0} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>玉掛け</span>
                            </label>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q1} onChange={v.chk_q1} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>小型移動式クレーン</span>
                            </label>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q2} onChange={v.chk_q2} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>移動式クレーン運転士</span>
                            </label>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q3} onChange={v.chk_q3} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>クレーン・デリック運転士</span>
                            </label>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q4} onChange={v.chk_q4} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>床上操作式クレーン</span>
                            </label>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q5} onChange={v.chk_q5} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>車両系建設機械（整地・運搬・積込み用及び掘削用）</span>
                            </label>
                            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.6", padding: "4px 0" }}>
                              <input type="checkbox" checked={v.q6} onChange={v.chk_q6} style={{ width: "22px", height: "22px", flex: "none", margin: "2px 0 0" }} />
                              <span>フォークリフト</span>
                            </label>
                          </div>
                        </fieldset>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                          <label htmlFor="t_other" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                            その他の資格
                            <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                          </label>
                          <input id="t_other" type="text" value={v.other} onChange={v.set_other} placeholder="例：大型特殊免許、1級土木施工管理技士" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                        </div>
                      </div>
                    </>
                  )}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="t_name" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      お名前
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="t_name" type="text" value={v.name} onChange={v.set_name} placeholder="例：堺 太郎" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="t_kana" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      フリガナ
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="t_kana" type="text" value={v.kana} onChange={v.set_kana} placeholder="例：サカイ タロウ" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="t_corp" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社名
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="t_corp" type="text" value={v.corp} onChange={v.set_corp} placeholder="個人の方は空欄で結構です" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="t_tel" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      電話番号
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="t_tel" type="tel" value={v.tel} onChange={v.set_tel} placeholder="例：090-0000-0000" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="t_mail" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      メールアドレス
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="t_mail" type="email" value={v.mail} onChange={v.set_mail} placeholder="例：taro@example.com" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="t_body" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      お問い合わせ内容
                      {v.bodyReq && (
                        <>
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </>
                      )}
                      {v.isKyujin && (
                        <>
                          <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                        </>
                      )}
                    </label>
                    <textarea id="t_body" rows={6} value={v.body} onChange={v.set_body} placeholder="ご質問やご相談の内容をご記入ください" style={{ font: "inherit", fontSize: "17px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", padding: "12px", minHeight: "160px", resize: "vertical" }}></textarea>
                  </div>
                  <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.7", padding: "6px 0", gridColumn: "1 / -1" }}>
                    <input type="checkbox" checked={v.agree} onChange={v.chk_agree} style={{ width: "24px", height: "24px", flex: "none", margin: "2px 0 0" }} />
                    <span>
                      個人情報の取り扱いに同意します{" "}
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </span>
                  </label>
                </div>
                {v.err && (
                  <>
                    <p role="alert" style={{ margin: "0", color: "#A3281E", fontSize: "16px", fontWeight: "700", lineHeight: "1.7" }}>{v.errText}</p>
                  </>
                )}
                <div>
                  <button type="button" onClick={v.send} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35" }}>この内容で送信する</button>
                </div>
              </>
            )}
            {v.sent && (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h2 style={{ margin: "0", fontSize: "clamp(24px, 3vw, 30px)", fontWeight: "900", color: "#14407C" }}>お問い合わせを受け付けました</h2>
                  <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8" }}>
                    {v.name} 様、お問い合わせいただきありがとうございます。
                    <br />
                    内容を確認のうえ、担当者よりご連絡いたします。
                  </p>
                  <div style={{ background: "#EEF2F7", borderRadius: "6px", padding: "16px 20px", fontSize: "16px", lineHeight: "1.8" }}>
                    <strong style={{ color: "#14407C" }}>お問い合わせの種類</strong>
                    ：{v.kind}
                    {v.isKyujin && (
                      <>
                        <br />
                        <strong style={{ color: "#14407C" }}>保有資格</strong>
                        ：{v.qualText}
                      </>
                    )}
                  </div>
                  <div>
                    <button type="button" onClick={v.reset} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C" }}>見本を最初から試す</button>
                  </div>
                </div>
              </>
            )}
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
