"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useYoyaku } from "@/lib/yoyaku";
import type { Schedule } from "@/lib/schedule";

export default function YoyakuPage({ start = 1, course = "tama", schedule, live = false, mailReady = false }: { start?: number; course?: string; schedule: Schedule; live?: boolean; mailReady?: boolean }) {
  const v = useYoyaku({ start, course, schedule, live, mailReady });
  return (
    <>
    <div style={{ background: "#FFFFFF", color: "#1B2430", fontFamily: "'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif", minHeight: "100%", overflowWrap: "anywhere" }}>
      {v.sampleMode && (
        <div style={{ background: "#FFF3CF", fontSize: "15px", lineHeight: "1.6", padding: "10px 20px", textAlign: "center" }}>見本の画面です。日付と空き状況は仮のもので、入力した内容はどこにも送られません。</div>
      )}
      <header style={{ background: "#14407C", color: "#FFFFFF", padding: "16px 20px" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "6px 24px", alignItems: "baseline", justifyContent: "space-between" }}>
          <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "22px", fontWeight: "900" }}>堺トレーニングセンター</Link>
        </div>
      </header>
      <main style={{ maxWidth: "860px", margin: "0 auto", padding: "32px 20px 56px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "26px" }}>
        <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px" }}>
          {v.steps.map((s: any, sIndex: number) => (
            <Fragment key={sIndex}>
              <li style={{ borderTop: `6px solid ${s.bar}`, paddingTop: "8px", fontSize: "15px", fontWeight: "700", color: "#14407C" }}>{s.label}</li>
            </Fragment>
          ))}
        </ol>
        {v.is1 && (
          <>
            <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <Link href="/" style={{ alignSelf: "flex-start", fontSize: "16px", fontWeight: "700", padding: "10px 0" }}>ホームに戻る</Link>
              <h1 style={{ margin: "0", fontSize: "28px", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>コースと日程を選ぶ</h1>
              <div role="group" aria-label="コース" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "10px" }}>
                {v.courses.map((c: any, cIndex: number) => (
                  <Fragment key={cIndex}>
                    <button type="button" aria-pressed={c.on} onClick={c.pick} style={{ font: "inherit", cursor: "pointer", borderRadius: "4px", padding: "14px 16px", textAlign: "left", lineHeight: "1.6", background: c.bg, color: c.fg, border: "2px solid #14407C" }}>
                      <span style={{ display: "block", fontSize: "17px", fontWeight: "900" }}>{c.name}</span>
                      <span style={{ display: "block", fontSize: "16px" }}>{c.sub}</span>
                    </button>
                  </Fragment>
                ))}
              </div>
              {v.isC16 && (
                <>
                  <p style={{ margin: "0", background: "#EEF2F7", borderRadius: "6px", padding: "14px 18px", fontSize: "16px", lineHeight: "1.8" }}>
                    16時間コースは、玉掛け・床上操作式クレーンの修了証か、クレーンなどの運転士免許をお持ちの方が対象です。
                    <br />
                    <strong style={{ color: "#14407C" }}>お申し込みの際に修了証・免許証の写し（両面）を提出していただき、講習当日は原本をお持ちください。</strong>
                  </p>
                </>
              )}
              {v.mitei && (
                <>
                  <div style={{ border: "2px solid #14407C", borderRadius: "6px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
                    <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.6", fontWeight: "900", color: "#14407C" }}>
                      <span style={{ display: "inline-block" }}>現在、次回の講習日程を</span>
                      <span style={{ display: "inline-block" }}>調整中です。</span>
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>日程が決まり次第、このホームページでお知らせします。</p>
                  </div>
                </>
              )}
              {v.ari && (
                <>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                    {v.dates.map((d: any, dIndex: number) => (
                      <Fragment key={dIndex}>
                        <li style={{ border: "1px solid #C9D1DC", borderRadius: "6px", padding: "18px 20px", display: "flex", flexWrap: "wrap", gap: "12px 24px", alignItems: "center", justifyContent: "space-between" }}>
                          <div style={{ flex: "1 1 260px", fontSize: "20px", fontWeight: "900", color: "#14407C", lineHeight: "1.5" }}>
                            <span style={{ display: "inline-block" }}>{d.from}〜</span>
                            <span style={{ display: "inline-block" }}>{d.to}</span>
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}>
                            <span style={{ fontSize: "16px", fontWeight: "700", padding: "6px 12px", borderRadius: "4px", background: d.bg, color: d.fg }}>{d.status}</span>
                            {d.open && (
                              <>
                                <button type="button" onClick={d.pick} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35" }}>申し込む</button>
                              </>
                            )}
                            {d.full && (
                              <>
                                <button type="button" disabled style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", background: "#E3E8EF", color: "#55606F", border: "2px solid #E3E8EF", cursor: "not-allowed" }}>申し込めません</button>
                              </>
                            )}
                          </div>
                        </li>
                      </Fragment>
                    ))}
                  </ul>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8" }}>最低定員に満たない場合は、開催を中止することがあります。</p>
                </>
              )}
              <div style={{ background: "#EEF2F7", borderRadius: "6px", padding: "20px 20px 8px" }}>
                <h2 style={{ margin: "0 0 12px", fontSize: "19px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>申し込む前に確認してください</h2>
                <dl style={{ margin: "0", fontSize: "16px", lineHeight: "1.7" }}>
                  <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "none", width: "4.5em", fontWeight: "700", color: "#14407C" }}>服装</dt>
                    <dd style={{ margin: "0", minWidth: "0" }}>長袖・長ズボン、ヘルメット、安全靴</dd>
                  </div>
                  <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "none", width: "4.5em", fontWeight: "700", color: "#14407C" }}>持ち物</dt>
                    <dd style={{ margin: "0", minWidth: "0" }}>雨天時は雨具。コースごとの持ち物は受講案内でお知らせします</dd>
                  </div>
                  <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "none", width: "4.5em", fontWeight: "700", color: "#14407C" }}>時間</dt>
                    <dd style={{ margin: "0", minWidth: "0" }}>開始時刻を過ぎると受講できません。余裕を持ってお越しください</dd>
                  </div>
                  <div style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "none", width: "4.5em", fontWeight: "700", color: "#14407C" }}>返金</dt>
                    <dd style={{ margin: "0", minWidth: "0" }}>お客様の都合によるキャンセルの場合、受講料は返金できません</dd>
                  </div>
                </dl>
              </div>
            </section>
          </>
        )}
        {v.is2 && (
          <>
            <section style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
              <h1 style={{ margin: "0", fontSize: "28px", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>申込書の内容を入力</h1>
              {/* 人には見えない欄。機械による送信の見分けに使う（入力しないでください） */}
              <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: "1px", height: "1px", overflow: "hidden" }}>
                <label htmlFor="website">この欄は入力しないでください</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={v.setWebsite} />
              </div>
              <div style={{ background: "#EEF2F7", borderRadius: "6px", padding: "18px 20px", fontSize: "16px", lineHeight: "1.8" }}>
                <strong style={{ fontSize: "18px", color: "#14407C" }}>{v.selCourse}</strong>
                <br />
                {v.selDate}
                <br />
                受講料 {v.selFee}（テキスト代・税込）
              </div>
              {v.sampleMode && (
              <div>
                <button type="button" onClick={v.sample} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C" }}>見本の内容を自動で入れる</button>
              </div>
              )}
              <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>受講する方</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="name" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      お名前
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="name" type="text" value={v.name} onChange={v.set_name} placeholder="例：堺 太郎" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="kana" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      フリガナ
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="kana" type="text" value={v.kana} onChange={v.set_kana} placeholder="例：サカイ タロウ" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="old" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      旧姓・通称
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="old" type="text" value={v.old} onChange={v.set_old} placeholder="修了証に併記したい方だけ" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="era" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      生年月日
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <span style={{ flex: "1 1 110px" }}>
                        <select id="era" value={v.era} onChange={v.set_era} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                          <option value="">元号</option>
                          <option value="昭和">昭和</option>
                          <option value="平成">平成</option>
                        </select>
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px", flex: "1 1 74px" }}>
                        <input id="by" aria-label="生年月日の年" inputMode="numeric" value={v.by} onChange={v.set_by} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", minWidth: "0" }} />
                        年
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px", flex: "1 1 74px" }}>
                        <input id="bm" aria-label="生年月日の月" inputMode="numeric" value={v.bm} onChange={v.set_bm} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", minWidth: "0" }} />
                        月
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px", flex: "1 1 74px" }}>
                        <input id="bd" aria-label="生年月日の日" inputMode="numeric" value={v.bd} onChange={v.set_bd} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", minWidth: "0" }} />
                        日
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="tel" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      電話番号
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="tel" type="tel" value={v.tel} onChange={v.set_tel} placeholder="本人と連絡がとれる番号" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="mail" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      メールアドレス
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="mail" type="email" value={v.mail} onChange={v.set_mail} placeholder="例：taro@example.com" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                </div>
              </section>
              <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>住所</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="zip" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      郵便番号
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="zip" type="text" value={v.zip} onChange={v.set_zip} placeholder="例：590-0152" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="pref" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      都道府県
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <select id="pref" value={v.pref} onChange={v.set_pref} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                      <option value="">選んでください</option>
                      <option value="北海道">北海道</option>
                      <option value="青森県">青森県</option>
                      <option value="岩手県">岩手県</option>
                      <option value="宮城県">宮城県</option>
                      <option value="秋田県">秋田県</option>
                      <option value="山形県">山形県</option>
                      <option value="福島県">福島県</option>
                      <option value="茨城県">茨城県</option>
                      <option value="栃木県">栃木県</option>
                      <option value="群馬県">群馬県</option>
                      <option value="埼玉県">埼玉県</option>
                      <option value="千葉県">千葉県</option>
                      <option value="東京都">東京都</option>
                      <option value="神奈川県">神奈川県</option>
                      <option value="新潟県">新潟県</option>
                      <option value="富山県">富山県</option>
                      <option value="石川県">石川県</option>
                      <option value="福井県">福井県</option>
                      <option value="山梨県">山梨県</option>
                      <option value="長野県">長野県</option>
                      <option value="岐阜県">岐阜県</option>
                      <option value="静岡県">静岡県</option>
                      <option value="愛知県">愛知県</option>
                      <option value="三重県">三重県</option>
                      <option value="滋賀県">滋賀県</option>
                      <option value="京都府">京都府</option>
                      <option value="大阪府">大阪府</option>
                      <option value="兵庫県">兵庫県</option>
                      <option value="奈良県">奈良県</option>
                      <option value="和歌山県">和歌山県</option>
                      <option value="鳥取県">鳥取県</option>
                      <option value="島根県">島根県</option>
                      <option value="岡山県">岡山県</option>
                      <option value="広島県">広島県</option>
                      <option value="山口県">山口県</option>
                      <option value="徳島県">徳島県</option>
                      <option value="香川県">香川県</option>
                      <option value="愛媛県">愛媛県</option>
                      <option value="高知県">高知県</option>
                      <option value="福岡県">福岡県</option>
                      <option value="佐賀県">佐賀県</option>
                      <option value="長崎県">長崎県</option>
                      <option value="熊本県">熊本県</option>
                      <option value="大分県">大分県</option>
                      <option value="宮崎県">宮崎県</option>
                      <option value="鹿児島県">鹿児島県</option>
                      <option value="沖縄県">沖縄県</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="city" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      市区町村
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="city" type="text" value={v.city} onChange={v.set_city} placeholder="例：堺市南区" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="rest" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      町名・番地・建物名
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="rest" type="text" value={v.rest} onChange={v.set_rest} placeholder="例：和田2934-4" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                </div>
              </section>
              <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>勤務先（個人の方は空欄でOK）</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="corp" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社名
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="corp" type="text" value={v.corp} onChange={v.set_corp} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="czip" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社の郵便番号
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="czip" type="text" value={v.czip} onChange={v.set_czip} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="cpref" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社の都道府県
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <select id="cpref" value={v.cpref} onChange={v.set_cpref} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                      <option value="">選んでください</option>
                      <option value="北海道">北海道</option>
                      <option value="青森県">青森県</option>
                      <option value="岩手県">岩手県</option>
                      <option value="宮城県">宮城県</option>
                      <option value="秋田県">秋田県</option>
                      <option value="山形県">山形県</option>
                      <option value="福島県">福島県</option>
                      <option value="茨城県">茨城県</option>
                      <option value="栃木県">栃木県</option>
                      <option value="群馬県">群馬県</option>
                      <option value="埼玉県">埼玉県</option>
                      <option value="千葉県">千葉県</option>
                      <option value="東京都">東京都</option>
                      <option value="神奈川県">神奈川県</option>
                      <option value="新潟県">新潟県</option>
                      <option value="富山県">富山県</option>
                      <option value="石川県">石川県</option>
                      <option value="福井県">福井県</option>
                      <option value="山梨県">山梨県</option>
                      <option value="長野県">長野県</option>
                      <option value="岐阜県">岐阜県</option>
                      <option value="静岡県">静岡県</option>
                      <option value="愛知県">愛知県</option>
                      <option value="三重県">三重県</option>
                      <option value="滋賀県">滋賀県</option>
                      <option value="京都府">京都府</option>
                      <option value="大阪府">大阪府</option>
                      <option value="兵庫県">兵庫県</option>
                      <option value="奈良県">奈良県</option>
                      <option value="和歌山県">和歌山県</option>
                      <option value="鳥取県">鳥取県</option>
                      <option value="島根県">島根県</option>
                      <option value="岡山県">岡山県</option>
                      <option value="広島県">広島県</option>
                      <option value="山口県">山口県</option>
                      <option value="徳島県">徳島県</option>
                      <option value="香川県">香川県</option>
                      <option value="愛媛県">愛媛県</option>
                      <option value="高知県">高知県</option>
                      <option value="福岡県">福岡県</option>
                      <option value="佐賀県">佐賀県</option>
                      <option value="長崎県">長崎県</option>
                      <option value="熊本県">熊本県</option>
                      <option value="大分県">大分県</option>
                      <option value="宮崎県">宮崎県</option>
                      <option value="鹿児島県">鹿児島県</option>
                      <option value="沖縄県">沖縄県</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="ccity" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社の市区町村
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="ccity" type="text" value={v.ccity} onChange={v.set_ccity} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="crest" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社の町名・番地・建物名
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="crest" type="text" value={v.crest} onChange={v.set_crest} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="ctel" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社の電話番号
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="ctel" type="tel" value={v.ctel} onChange={v.set_ctel} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="cfax" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      会社のFAX番号
                      <span style={{ fontSize: "14px", background: "#E3E8EF", padding: "1px 8px", borderRadius: "3px" }}>任意</span>
                    </label>
                    <input id="cfax" type="tel" value={v.cfax} onChange={v.set_cfax} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                  </div>
                  <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.7", padding: "6px 0", gridColumn: "1 / -1" }}>
                    <input type="checkbox" checked={v.subsidy} onChange={v.chk_subsidy} style={{ width: "24px", height: "24px", flex: "none", margin: "2px 0 0" }} />
                    <span>人材開発支援助成金を利用します（利用する方だけチェック）</span>
                  </label>
                </div>
              </section>
              {v.isC16 && (
                <>
                  <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                    <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>お持ちの資格（16時間コースに必要です）</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                        <label htmlFor="lic" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                          資格の種類
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </label>
                        <select id="lic" value={v.lic} onChange={v.set_lic} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                          <option value="">選んでください</option>
                          <option value="skill">技能講習の修了証</option>
                          <option value="license">運転士免許</option>
                        </select>
                      </div>
                      {v.licSkill && (
                        <>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            <label htmlFor="lkindS" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                              修了した講習
                              <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                            </label>
                            <select id="lkindS" value={v.lkindS} onChange={v.set_lkindS} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                              <option value="">選んでください</option>
                              <option value="玉掛け">玉掛け</option>
                              <option value="床上操作式クレーン">床上操作式クレーン</option>
                            </select>
                          </div>
                        </>
                      )}
                      {v.licLicense && (
                        <>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            <label htmlFor="lkindL" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                              免許の種類
                              <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                            </label>
                            <select id="lkindL" value={v.lkindL} onChange={v.set_lkindL} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                              <option value="">選んでください</option>
                              <option value="クレーン">クレーン</option>
                              <option value="デリック">デリック</option>
                              <option value="クレーン・デリック">クレーン・デリック</option>
                              <option value="揚貨装置">揚貨装置</option>
                            </select>
                          </div>
                        </>
                      )}
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                        <label htmlFor="lera" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                          修了日・取得日
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </label>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                          <span style={{ flex: "1 1 110px" }}>
                            <select id="lera" value={v.lera} onChange={v.set_lera} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                              <option value="">元号</option>
                              <option value="昭和">昭和</option>
                              <option value="平成">平成</option>
                              <option value="令和">令和</option>
                            </select>
                          </span>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px", flex: "1 1 74px" }}>
                            <input id="ly" aria-label="修了日・取得日の年" inputMode="numeric" value={v.ly} onChange={v.set_ly} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", minWidth: "0" }} />
                            年
                          </span>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px", flex: "1 1 74px" }}>
                            <input id="lm" aria-label="修了日・取得日の月" inputMode="numeric" value={v.lm} onChange={v.set_lm} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", minWidth: "0" }} />
                            月
                          </span>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px", flex: "1 1 74px" }}>
                            <input id="ld" aria-label="修了日・取得日の日" inputMode="numeric" value={v.ld} onChange={v.set_ld} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430", minWidth: "0" }} />
                            日
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label htmlFor="lno" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                          修了証番号・免許証番号
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </label>
                        <input id="lno" type="text" value={v.lno} onChange={v.set_lno} placeholder="" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label htmlFor="lorg" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                          交付した機関・局の名前
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </label>
                        <input id="lorg" type="text" value={v.lorg} onChange={v.set_lorg} placeholder="例：堺トレーニングセンター" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                        <label htmlFor="licfile" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                          修了証・免許証の写し（両面）
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </label>
                        <input id="licfile" type="file" accept="image/*" multiple onChange={v.setLicense} style={{ font: "inherit", fontSize: "16px", minHeight: "50px" }} />
                        {v.licCount > 0 && <span style={{ fontSize: "15px", lineHeight: "1.6" }}>{v.licCount}枚選びました。表と裏の2枚を選んでください（1枚に両面が写っていれば1枚で大丈夫です）。</span>}
                      </div>
                    </div>
                  </section>
                </>
              )}
              <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>証明写真</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
                    <label htmlFor="photofile" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      写真を選ぶ（縦30mm×横24mm）
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <input id="photofile" type="file" accept="image/*" onChange={v.setPhoto} style={{ font: "inherit", fontSize: "16px", minHeight: "50px" }} />
                    <span style={{ fontSize: "15px", lineHeight: "1.6" }}>スマホで撮った写真も選べます。{v.sampleMode ? "見本では、選ばなくても先に進めます。" : "顔がはっきり写った、正面からの写真を選んでください。"}</span>
                  </div>
                </div>
              </section>
              <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>領収書</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="receipt" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                      領収書の発行
                      <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                    </label>
                    <select id="receipt" value={v.receipt} onChange={v.set_receipt} style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }}>
                      <option value="">選んでください</option>
                      <option value="no">希望しない</option>
                      <option value="yes">希望する</option>
                    </select>
                  </div>
                  {v.wantReceipt && (
                    <>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label htmlFor="receiptName" style={{ fontSize: "16px", fontWeight: "700", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                          領収書の宛名
                          <span style={{ fontSize: "14px", background: "#A3281E", color: "#FFFFFF", padding: "1px 8px", borderRadius: "3px" }}>必須</span>
                        </label>
                        <input id="receiptName" type="text" value={v.receiptName} onChange={v.set_receiptName} placeholder="会社名など" style={{ font: "inherit", fontSize: "17px", minHeight: "50px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", width: "100%", boxSizing: "border-box", background: "#FFFFFF", color: "#1B2430" }} />
                      </div>
                    </>
                  )}
                </div>
              </section>
              <section style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "2px solid #14407C", paddingTop: "18px" }}>
                <h2 style={{ margin: "0", fontSize: "21px", fontWeight: "900", color: "#14407C" }}>確認</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "18px 20px" }}>
                  <ul style={{ margin: "0", paddingLeft: "1.3em", fontSize: "16px", lineHeight: "1.9", gridColumn: "1 / -1" }}>
                    <li>虚偽の申請は違法行為で、修了証が無効になります。</li>
                    <li>異常気象・災害・交通事情で出席できなくなった方は、講習を延期します。</li>
                    <li>講義は日本語で行います。</li>
                    <li>服装は長袖・長ズボン、ヘルメット、安全靴です。</li>
                    <li>講習開始後の遅刻・早退・欠席は欠格となり、受講料は返金できません。</li>
                    <li>お客様の都合によるキャンセルの場合も、受講料は返金できません。</li>
                  </ul>
                  <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.7", padding: "6px 0", gridColumn: "1 / -1" }}>
                    <input type="checkbox" checked={v.agree} onChange={v.chk_agree} style={{ width: "24px", height: "24px", flex: "none", margin: "2px 0 0" }} />
                    <span>上の注意事項をすべて確認しました。</span>
                  </label>
                  <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.7", padding: "6px 0", gridColumn: "1 / -1" }}>
                    <input type="checkbox" checked={v.agree2} onChange={v.chk_agree2} style={{ width: "24px", height: "24px", flex: "none", margin: "2px 0 0" }} />
                    <span>申込書の同意事項（虚偽の記載がないこと、反社会的勢力に属さないこと、講習の妨害をしないことなど）に同意します。</span>
                  </label>
                  {v.privacy && (
                    <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", lineHeight: "1.7", padding: "6px 0", gridColumn: "1 / -1" }}>
                      <input type="checkbox" checked={v.agree3} onChange={v.chk_agree3} style={{ width: "24px", height: "24px", flex: "none", margin: "2px 0 0" }} />
                      <span><Link href="/privacy" target="_blank" style={{ color: "#14407C", fontWeight: 700 }}>個人情報保護方針</Link>を確認し、同意します。</span>
                    </label>
                  )}
                </div>
              </section>
              {v.err && (
                <>
                  <p role="alert" style={{ margin: "0", color: "#A3281E", fontSize: "16px", fontWeight: "700", lineHeight: "1.7" }}>{v.errText}</p>
                </>
              )}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button type="button" onClick={v.submit} disabled={v.sending} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#DDAE35", color: "#14407C", border: "2px solid #DDAE35" }}>{v.sending ? "送信しています…" : "この内容で申し込む"}</button>
                <button type="button" onClick={v.back} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C" }}>日程を選び直す</button>
              </div>
            </section>
          </>
        )}
        {v.is3 && (
          <>
            <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h1 style={{ margin: "0", fontSize: "28px", lineHeight: "1.4", fontWeight: "900", color: "#14407C" }}>お申し込みを受け付けました</h1>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8" }}>{v.name} 様、お申し込みいただきありがとうございます。下記の振込先へ、受講料をお振り込みください。ご入金を確認した時点で受付完了となり、受講案内をお送りします。</p>
              <div style={{ border: "3px solid #DDAE35", borderRadius: "8px", padding: "20px 22px 10px", background: "#FFFFFF" }}>
                <h2 style={{ margin: "0 0 10px", fontSize: "22px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>お振り込みのご案内</h2>
                <dl style={{ margin: "0", fontSize: "17px", lineHeight: "1.7" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "10px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "0 0 7em", fontWeight: "700", color: "#14407C" }}>受講料</dt>
                    <dd style={{ margin: "0", flex: "1 1 220px", minWidth: "0" }}>
                      <strong style={{ fontSize: "22px", color: "#14407C" }}>{v.selFee}</strong>
                      （テキスト代・税込）
                    </dd>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "10px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "0 0 7em", fontWeight: "700", color: "#14407C" }}>振込期限</dt>
                    <dd style={{ margin: "0", flex: "1 1 220px", minWidth: "0" }}>
                      {v.selLate ? (
                        <>
                          <strong style={{ fontSize: "20px", color: "#A3281E" }}>お申し込み後、なるべく早く</strong>
                          （講習開始日の前日まで）
                        </>
                      ) : (
                        <>
                          <strong style={{ fontSize: "20px", color: "#A3281E" }}>{v.selDue}</strong>
                          まで（受講開始日の1週間前）
                        </>
                      )}
                    </dd>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "10px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "0 0 7em", fontWeight: "700", color: "#14407C" }}>振込先</dt>
                    <dd style={{ margin: "0", flex: "1 1 220px", minWidth: "0" }}>
                      <span style={{ display: "inline-block" }}>関西みらい銀行</span>
                      {" "}
                      <span style={{ display: "inline-block" }}>深井支店</span>
                      <br />
                      <span style={{ display: "inline-block" }}>普通</span>
                      {" "}
                      <strong style={{ fontSize: "22px", letterSpacing: "0.06em", color: "#14407C" }}>0119776</strong>
                    </dd>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "10px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "0 0 7em", fontWeight: "700", color: "#14407C" }}>口座名義</dt>
                    <dd style={{ margin: "0", flex: "1 1 220px", minWidth: "0" }}>カ）ダイユウコウギョウ</dd>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "10px 0", borderTop: "1px solid #C9D1DC" }}>
                    <dt style={{ flex: "0 0 7em", fontWeight: "700", color: "#14407C" }}>手数料</dt>
                    <dd style={{ margin: "0", flex: "1 1 220px", minWidth: "0" }}>振込手数料はお客様のご負担となります</dd>
                  </div>
                </dl>
              </div>
              {v.mailReady ? (
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8", background: "#EEF2F7", borderRadius: "6px", padding: "14px 18px" }}>
                同じ内容を{" "}
                <strong>{v.mailTo}</strong>
                {" "}宛にメールでお送りしました。メールが届かない場合は、お問い合わせフォームまたはお電話（072-292-6149）にてご連絡ください。
              </p>
              ) : (
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8", background: "#EEF2F7", borderRadius: "6px", padding: "14px 18px" }}>
                この画面を印刷するか、写真に撮って控えにしてください。お申し込みの内容について、事務所からお電話することがあります。ご不明な点は、お電話（072-292-6149）にてご連絡ください。
              </p>
              )}
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8" }}>申込書の郵送は不要です。講習当日は、本人確認書類（運転免許証、マイナンバーカードなど）をお持ちください。</p>
              <div style={{ background: "#EEF2F7", borderRadius: "6px", padding: "18px 20px", fontSize: "16px", lineHeight: "1.8" }}>
                <strong style={{ fontSize: "18px", color: "#14407C" }}>{v.selCourse}</strong>
                <br />
                {v.selDate}
                <br />
                受講料 {v.selFee}（テキスト代・税込）
              </div>
              {v.sampleMode && (
              <>
              <div>
                <button type="button" onClick={v.reset} style={{ minHeight: "52px", padding: "0 26px", borderRadius: "4px", font: "inherit", fontSize: "17px", fontWeight: "700", cursor: "pointer", background: "#FFFFFF", color: "#14407C", border: "2px solid #14407C" }}>見本を最初から試す</button>
              </div>
              <div style={{ borderTop: "2px solid #14407C", paddingTop: "22px", marginTop: "12px" }}>
                <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", fontWeight: "900", color: "#14407C" }}>事務所に届く申込用紙</h2>
                <p style={{ margin: "6px 0 16px", fontSize: "16px", lineHeight: "1.8" }}>入力した内容が、今の申込用紙にそのまま入ります。この部分は、申し込んだ方には見えません。</p>
                {v.pTama && (
                  <>
                    <div style={{ position: "relative", width: "100%", maxWidth: "820px", border: "1px solid #C9D1DC", boxSizing: "border-box" }}>
                      <img src="/assets/forms/form-tama.png" alt="受講申込書" style={{ display: "block", width: "100%", height: "auto" }} />
                      {v.photo && (
                        <>
                          <img src={v.photo} alt="証明写真" style={{ position: "absolute", left: "82%", top: "7.2%", width: "10.8%", height: "9.6%", objectFit: "cover" }} />
                        </>
                      )}
                      <svg viewBox="0 0 910 1286" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                        {v.pa.t.map((t: any, tIndex: number) => (
                          <Fragment key={tIndex}>
                            <text x={t.x} y={t.yy} fontSize={t.s} textAnchor={t.a} fill="#14206E" fontWeight="500">{t.t}</text>
                          </Fragment>
                        ))}
                        {v.pa.o.map((o: any, oIndex: number) => (
                          <Fragment key={oIndex}>
                            <ellipse cx={o.x} cy={o.y} rx={o.rx} ry={o.ry} fill="none" stroke="#14206E" strokeWidth="1.6" />
                          </Fragment>
                        ))}
                        {v.pa.c.map((c: any, cIndex: number) => (
                          <Fragment key={cIndex}>
                            <path d={c.d} fill="none" stroke="#14206E" strokeWidth="2.4" />
                          </Fragment>
                        ))}
                      </svg>
                    </div>
                  </>
                )}
                {v.pC20 && (
                  <>
                    <div style={{ position: "relative", width: "100%", maxWidth: "820px", border: "1px solid #C9D1DC", boxSizing: "border-box" }}>
                      <img src="/assets/forms/form-c20.png" alt="受講申込書" style={{ display: "block", width: "100%", height: "auto" }} />
                      {v.photo && (
                        <>
                          <img src={v.photo} alt="証明写真" style={{ position: "absolute", left: "82%", top: "7.2%", width: "10.8%", height: "9.6%", objectFit: "cover" }} />
                        </>
                      )}
                      <svg viewBox="0 0 910 1286" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                        {v.pa.t.map((t: any, tIndex: number) => (
                          <Fragment key={tIndex}>
                            <text x={t.x} y={t.yy} fontSize={t.s} textAnchor={t.a} fill="#14206E" fontWeight="500">{t.t}</text>
                          </Fragment>
                        ))}
                        {v.pa.o.map((o: any, oIndex: number) => (
                          <Fragment key={oIndex}>
                            <ellipse cx={o.x} cy={o.y} rx={o.rx} ry={o.ry} fill="none" stroke="#14206E" strokeWidth="1.6" />
                          </Fragment>
                        ))}
                        {v.pa.c.map((c: any, cIndex: number) => (
                          <Fragment key={cIndex}>
                            <path d={c.d} fill="none" stroke="#14206E" strokeWidth="2.4" />
                          </Fragment>
                        ))}
                      </svg>
                    </div>
                  </>
                )}
                {v.isC16 && (
                  <>
                    <div style={{ position: "relative", width: "100%", maxWidth: "820px", border: "1px solid #C9D1DC", boxSizing: "border-box" }}>
                      <img src="/assets/forms/form-c16a.png" alt="受講申込書" style={{ display: "block", width: "100%", height: "auto" }} />
                      {v.photo && (
                        <>
                          <img src={v.photo} alt="証明写真" style={{ position: "absolute", left: "82%", top: "7.2%", width: "10.8%", height: "9.6%", objectFit: "cover" }} />
                        </>
                      )}
                      <svg viewBox="0 0 910 1286" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                        {v.pa.t.map((t: any, tIndex: number) => (
                          <Fragment key={tIndex}>
                            <text x={t.x} y={t.yy} fontSize={t.s} textAnchor={t.a} fill="#14206E" fontWeight="500">{t.t}</text>
                          </Fragment>
                        ))}
                        {v.pa.o.map((o: any, oIndex: number) => (
                          <Fragment key={oIndex}>
                            <ellipse cx={o.x} cy={o.y} rx={o.rx} ry={o.ry} fill="none" stroke="#14206E" strokeWidth="1.6" />
                          </Fragment>
                        ))}
                        {v.pa.c.map((c: any, cIndex: number) => (
                          <Fragment key={cIndex}>
                            <path d={c.d} fill="none" stroke="#14206E" strokeWidth="2.4" />
                          </Fragment>
                        ))}
                      </svg>
                    </div>
                    <div style={{ height: "24px" }}></div>
                    <div style={{ position: "relative", width: "100%", maxWidth: "820px", border: "1px solid #C9D1DC", boxSizing: "border-box" }}>
                      <img src="/assets/forms/form-c16b.png" alt="受講申込書" style={{ display: "block", width: "100%", height: "auto" }} />
                      <svg viewBox="0 0 910 1286" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                        {v.pb.t.map((t: any, tIndex: number) => (
                          <Fragment key={tIndex}>
                            <text x={t.x} y={t.yy} fontSize={t.s} textAnchor={t.a} fill="#14206E" fontWeight="500">{t.t}</text>
                          </Fragment>
                        ))}
                        {v.pb.o.map((o: any, oIndex: number) => (
                          <Fragment key={oIndex}>
                            <ellipse cx={o.x} cy={o.y} rx={o.rx} ry={o.ry} fill="none" stroke="#14206E" strokeWidth="1.6" />
                          </Fragment>
                        ))}
                        {v.pb.c.map((c: any, cIndex: number) => (
                          <Fragment key={cIndex}>
                            <path d={c.d} fill="none" stroke="#14206E" strokeWidth="2.4" />
                          </Fragment>
                        ))}
                      </svg>
                    </div>
                  </>
                )}
              </div>
              </>
              )}
            </section>
          </>
        )}
      </main>
    </div>
    </>
  );
}
