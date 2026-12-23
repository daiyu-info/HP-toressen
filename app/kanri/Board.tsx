"use client";

import { Fragment, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Person, TermView } from "@/lib/kanri/ledger";
import { cancel, hold, restore, saveContact, saveMemo, seen, toggle, type Result } from "./actions";

const CAP = 10;
const C = { ok: ["#DDF0E3", "#14532D"], wait: ["#FDE9C4", "#7A3E00"], ng: ["#A3281E", "#FFFFFF"] } as const;
type K = keyof typeof C;

function judge(p: Person, past: boolean): { st: string; k: K; order: number; reason?: string } {
  if (p.form && p.paid) return { st: "完了", k: "ok", order: 2 };
  const what = !p.form ? "申込書待ち" : "入金待ち";
  if (past) return { st: "要対応：" + what, k: "ng", order: 0, reason: !p.form ? "申込書が届いていません" : "入金が確認できていません" };
  return { st: what, k: "wait", order: 1 };
}

const seat = (n: number) => (n >= CAP ? ["満員", "#E3E8EF", "#4A5463"] : CAP - n <= 3 ? ["残りわずか", "#FDE9C4", "#7A3E00"] : ["空きあり", "#DDF0E3", "#14532D"]);
const COURSE_LABEL: Record<string, string> = { tama: "玉掛け（19時間）", c20: "小型移動式クレーン（20時間）", c16: "小型移動式クレーン（16時間）" };
const KIND = { c20: "20時間", c16: "16時間" } as const;
const isCrane = (key: string) => key.startsWith("crane|");
const via = (p: Person) => (p.via === "web" ? "Webで申し込み" : "電話で仮押さえ → 郵送");

const box = { background: "#FFFFFF", borderRadius: "8px", padding: "22px 24px", display: "flex", flexDirection: "column", gap: "14px" } as const;
const h2 = { margin: 0, fontSize: "18px", fontWeight: 900, color: "#14407C" } as const;
const input = { font: "inherit", fontSize: "17px", minHeight: "48px", padding: "0 12px", border: "1px solid #7C8AA0", borderRadius: "4px", boxSizing: "border-box" } as const;
const chip = (bg: string, fg: string) => ({ fontSize: "14px", fontWeight: 700, padding: "2px 10px", borderRadius: "4px", background: bg, color: fg, whiteSpace: "nowrap" }) as const;
const btn = (border: string, bg: string, fg: string) =>
  ({ font: "inherit", cursor: "pointer", minHeight: "44px", padding: "0 12px", borderRadius: "4px", fontSize: "15px", fontWeight: 700, whiteSpace: "nowrap", border: `2px solid ${border}`, background: bg, color: fg }) as const;
const th = { padding: "10px 6px", background: "#EEF2F7", color: "#14407C", borderBottom: "1px solid #C9D1DC" } as const;

export default function Board({ terms }: { terms: TermView[] }) {
  const [cur, setCur] = useState(() => {
    const i = terms.findIndex((t) => t.people.some((p) => judge(p, t.past).k === "ng"));
    return terms[Math.max(i, 0)]?.key ?? "";
  });
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [kind, setKind] = useState("");
  const [msg, setMsg] = useState<(Result & { at: "hold" | "list" }) | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [undo, setUndo] = useState<{ id: number; name: string } | null>(null);
  const [busy, start] = useTransition();
  const router = useRouter();

  // 新しい Web 申し込み（まだ見ていないもの）。台帳のいちばん上にお知らせを出す
  const fresh = terms.flatMap((x) => x.people.filter((p) => p.isNew).map((p) => ({ p, x })));

  // 開いたままでも新しい申し込みに気づけるよう、1分ごとに台帳を読み直す。タブの題名にも件数を出す
  useEffect(() => {
    const id = setInterval(() => { if (document.visibilityState === "visible") router.refresh(); }, 60_000);
    return () => clearInterval(id);
  }, [router]);
  useEffect(() => {
    const set = () => { document.title = (fresh.length ? `（新着${fresh.length}件）` : "") + document.title.replace(/^（新着\d+件）/, ""); };
    set();
    const id = setTimeout(set, 500); // 読み込み直後に題名が入れ直されることがあるので、少しあとにもう一度
    return () => clearTimeout(id);
  }, [fresh.length]);

  const markSeen = (ids: number[]) => { if (ids.length) start(async () => { try { await seen(ids); } catch {} }); };
  const openPerson = (key: string, p: Person) => {
    setCur(key); setMsg(null); setConfirmId(null); setUndo(null); setOpenId(p.id);
    if (p.isNew) markSeen([p.id]);
  };

  if (!terms.length) {
    return (
      <main style={{ maxWidth: "1160px", margin: "0 auto", padding: "28px 20px" }}>
        <p style={{ ...box, margin: 0, fontSize: "16px" }}>台帳に出す日程がありません。data/schedule.ts に日程を入れてください。</p>
      </main>
    );
  }

  const t = terms.find((x) => x.key === cur) ?? terms[0];
  const n = t.people.length, left = CAP - n;
  const rows = t.people.map((p, i) => ({ p, j: judge(p, t.past), i })).sort((a, b) => a.j.order - b.j.order || a.i - b.i);
  const ngRows = rows.filter((r) => r.j.k === "ng");
  const cnt = (k: K) => rows.filter((r) => r.j.k === k).length;

  const run = (fn: () => Promise<Result | void>, at: "hold" | "list" = "list", keepUndo = false) =>
    start(async () => {
      if (!keepUndo) setUndo(null);
      setMsg(null);
      try {
        const r = await fn();
        if (r) setMsg({ ...r, at });
      } catch {
        setMsg({ ok: false, msg: "保存できませんでした。通信の状態を確かめて、もう一度押してください。", at });
      }
    });

  return (
    <main style={{ maxWidth: "1160px", margin: "0 auto", padding: "28px 20px 48px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
      {fresh.length > 0 && (
        <div role="status" style={{ flex: "1 1 100%", minWidth: 0, background: "#FFF3CF", border: "3px solid #DDAE35", borderRadius: "8px", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center", justifyContent: "space-between" }}>
            <p style={{ margin: 0, fontSize: "18px", fontWeight: 900, color: "#14407C" }}>
              <span style={{ ...chip("#14407C", "#FFFFFF"), marginRight: "10px", fontSize: "15px" }}>新着</span>
              Webで新しい申し込みが {fresh.length}件 あります
            </p>
            <button type="button" disabled={busy} onClick={() => markSeen(fresh.map((f) => f.p.id))} style={btn("#14407C", "#FFFFFF", "#14407C")}>すべて確認済みにする</button>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
            {fresh.map(({ p, x }) => (
              <li key={p.id} style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center", background: "#FFFFFF", borderRadius: "6px", padding: "8px 12px" }}>
                <span style={{ fontSize: "16px", marginRight: "auto", minWidth: 0 }}>
                  <strong>{p.name}</strong> 様　{x.course}　{x.date}
                  <span style={{ fontSize: "13px", color: "#4A5463" }}>　{p.received} 受付</span>
                </span>
                <button type="button" onClick={() => openPerson(x.key, p)} style={btn("#DDAE35", "#DDAE35", "#14407C")}>内容を見る</button>
              </li>
            ))}
          </ul>
          <p style={{ margin: 0, fontSize: "14px", color: "#4A5463" }}>「内容を見る」を押すと、その日程の一覧でその方の詳細（申込書の PDF・写真）が開き、このお知らせから消えます。</p>
        </div>
      )}
      <nav aria-label="日程" style={{ flex: "1 1 320px", maxWidth: "380px", minWidth: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
        <h2 style={{ ...h2, marginBottom: "4px" }}>日程</h2>
        {terms.map((x) => {
          const on = x.key === t.key, c = seat(x.people.length);
          const js = x.people.map((p) => judge(p, x.past).k);
          const ng = js.filter((k) => k === "ng").length, wait = js.filter((k) => k === "wait").length;
          const nw = x.people.filter((p) => p.isNew).length;
          const todo = ng ? (["要対応 " + ng + "人", C.ng] as const) : wait ? (["待ち " + wait + "人", C.wait] as const) : x.people.length ? (["すべて完了", C.ok] as const) : null;
          return (
            <button key={x.key} type="button" aria-pressed={on} onClick={() => { setCur(x.key); setMsg(null); setOpenId(null); setConfirmId(null); setUndo(null); }}
              style={{ font: "inherit", cursor: "pointer", textAlign: "left", background: on ? "#14407C" : "#FFFFFF", color: on ? "#FFFFFF" : "#14407C", border: `2px solid ${ng ? "#A3281E" : "#14407C"}`, borderRadius: "6px", padding: "12px 14px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "14px", fontWeight: 700 }}>{x.course}</span>
              <span style={{ fontSize: "16px", fontWeight: 700, lineHeight: 1.5 }}>{x.date}</span>
              <span style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ fontSize: "15px", marginRight: "auto" }}>申込 {x.people.length}人／{CAP}人</span>
                {nw > 0 && <span style={chip(on ? "#DDAE35" : "#14407C", on ? "#14407C" : "#FFFFFF")}>新着 {nw}</span>}
                <span style={chip(c[1], c[2])}>{c[0]}</span>
                {todo && <span style={chip(todo[1][0], todo[1][1])}>{todo[0]}</span>}
              </span>
            </button>
          );
        })}
        <div style={{ marginTop: "8px", background: "#FFFFFF", borderRadius: "6px", padding: "12px 14px", fontSize: "14px", lineHeight: 1.9 }}>
          <div style={{ fontWeight: 700, color: "#14407C" }}>札の見方</div>
          <div><span style={chip(...C.ok)}>完了</span> 申込書も入金もそろっている</div>
          <div><span style={chip(...C.wait)}>申込書待ち</span> <span style={chip(...C.wait)}>入金待ち</span> 締切前なので待っている</div>
          <div><span style={chip(...C.ng)}>要対応</span> 締切を過ぎてもそろっていない</div>
        </div>
      </nav>

      <section style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ ...box, gap: "18px", borderTop: "6px solid #14407C" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 700 }}>{t.course}</p>
              <h1 style={{ margin: "4px 0 0", fontSize: "24px", lineHeight: 1.4, fontWeight: 900, color: "#14407C" }}>{t.date}</h1>
              {isCrane(t.key) && n > 0 && (
                <p style={{ margin: "4px 0 0", fontSize: "15px", fontWeight: 700 }}>
                  内訳：20時間 {t.people.filter((p) => p.kind === "c20").length}人・16時間 {t.people.filter((p) => p.kind === "c16").length}人
                  {t.people.some((p) => !p.kind) && <span style={{ color: "#A3281E" }}>・コース未選択 {t.people.filter((p) => !p.kind).length}人</span>}
                  <span style={{ fontWeight: 500, color: "#4A5463" }}>（2つのコースの合計で{CAP}人まで）</span>
                </p>
              )}
              <p style={{ margin: "4px 0 0", fontSize: "15px" }}>
                申込書・入金の締切：<strong style={{ color: t.past ? "#A3281E" : "#14407C" }}>{t.due}</strong>{t.past ? "（締切を過ぎています）" : ""}
              </p>
            </div>
            <div style={{ display: "flex", gap: "28px", alignItems: "baseline" }}>
              {([["申込", n, "#14407C"], ["定員", CAP, "#14407C"], ["残り", left, left <= 0 ? "#A3281E" : "#14407C"]] as const).map(([l, v, c]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "14px", fontWeight: 700 }}>{l}</div>
                  <div style={{ fontSize: "32px", fontWeight: 900, color: c }}>{v}<span style={{ fontSize: "16px" }}>人</span></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px" }}>
            {([["完了", cnt("ok"), C.ok], ["待ち（締切前）", cnt("wait"), C.wait], ["要対応", cnt("ng"), ngRows.length ? C.ng : (["#EEF2F7", "#4A5463"] as const)]] as const).map(([l, v, c]) => (
              <div key={l} style={{ background: c[0], color: c[1], borderRadius: "6px", padding: "10px 14px" }}>
                <div style={{ fontSize: "14px", fontWeight: 700 }}>{l}</div>
                <div style={{ fontSize: "26px", fontWeight: 900 }}>{v}<span style={{ fontSize: "15px" }}>人</span></div>
              </div>
            ))}
          </div>
          {ngRows.length > 0 && (
            <div role="alert" style={{ border: "2px solid #A3281E", borderRadius: "6px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <p style={{ margin: 0, fontSize: "16px", fontWeight: 900, color: "#A3281E" }}>締切を過ぎてもそろっていない方がいます。電話で確認するか、キャンセルして席を空けてください。</p>
              {ngRows.map((r) => (
                <p key={r.p.id} style={{ margin: 0, fontSize: "16px" }}><strong>{r.p.name}</strong>（{r.p.tel}）… {r.j.reason}</p>
              ))}
            </div>
          )}
        </div>

        <div style={box}>
          <h2 style={h2}>電話の問い合わせで席を押さえる</h2>
          {left <= 0 ? (
            <p role="alert" style={{ margin: 0, background: "#E3E8EF", color: "#1B2430", borderRadius: "6px", padding: "12px 16px", fontSize: "16px", fontWeight: 700 }}>
              満員のため押さえられません。キャンセルが出ると、また押さえられるようになります。
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                run(async () => {
                  const r = await hold(t.key, name, tel, kind);
                  if (r.ok) { setName(""); setTel(""); setKind(""); }
                  return r;
                }, "hold");
              }}
              style={{ display: "flex", flexWrap: "wrap", gap: "12px 16px", alignItems: "flex-end" }}
            >
              {isCrane(t.key) && (
                <div style={{ flex: "1 1 100%" }}>
                  <KindPick id="f_kind" value={kind} onChange={setKind} />
                </div>
              )}
              <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="f_name" style={{ fontSize: "15px", fontWeight: 700 }}>お名前</label>
                <input id="f_name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="例：堺 太郎" style={input} />
              </div>
              <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="f_tel" style={{ fontSize: "15px", fontWeight: 700 }}>電話番号</label>
                <input id="f_tel" type="tel" value={tel} onChange={(e) => setTel(e.target.value)} placeholder="例：090-0000-0000" style={input} />
              </div>
              <button type="submit" disabled={busy} style={{ font: "inherit", cursor: "pointer", minHeight: "48px", padding: "0 24px", borderRadius: "4px", border: "2px solid #DDAE35", background: "#DDAE35", color: "#14407C", fontSize: "17px", fontWeight: 700 }}>
                1席押さえる
              </button>
            </form>
          )}
          <p style={{ margin: 0, fontSize: "14px", color: "#4A5463" }}>押さえた方は「申込書待ち」になります。郵送で申込書が届いたら、一覧の「申込書」ボタンを押してください。</p>
          {msg?.at === "hold" && <Msg r={msg} />}

        </div>

        <div style={box}>
          {msg?.at === "list" && !undo && <Msg r={msg} />}
          {msg?.at === "list" && undo && (
            <div role="status" style={{ display: "flex", flexWrap: "wrap", gap: "10px 16px", alignItems: "center", background: "#FFF3CF", borderRadius: "6px", padding: "10px 14px" }}>
              <span style={{ fontSize: "15px", fontWeight: 700 }}>{msg.msg}</span>
              <button type="button" disabled={busy} onClick={() => run(() => restore(undo.id, undo.name))} style={btn("#14407C", "#FFFFFF", "#14407C")}>元に戻す</button>
            </div>
          )}
          <h2 style={h2}>
            申込者一覧<span style={{ fontSize: "14px", fontWeight: 500, color: "#4A5463" }}>（要対応・待ちの方が上に並びます。名前を押すと、その下に詳細とメモが開きます）</span>
          </h2>
          {n === 0 ? (
            <p style={{ margin: 0, fontSize: "16px" }}>まだ申し込みはありません。</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", minWidth: "640px", fontSize: "16px", lineHeight: 1.5, textAlign: "left", borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ ...th, width: "14%" }}>状況</th>
                    <th scope="col" style={{ ...th, width: "35%" }}>お名前</th>
                    <th scope="col" style={{ ...th, width: "15%" }}>申込書</th>
                    <th scope="col" style={{ ...th, width: "14%" }}>入金</th>
                    <th scope="col" style={{ ...th, width: "22%" }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ p, j }, i) => {
                    const td = { padding: "10px 6px", background: j.k === "ng" ? "#FBEAE8" : "#FFFFFF", borderBottom: i === rows.length - 1 ? "none" : "1px solid #C9D1DC", whiteSpace: "nowrap" } as const;
                    const ok = (v: boolean) => (v ? btn("#DDF0E3", "#DDF0E3", "#14532D") : btn("#DDAE35", "#FFFFFF", "#7A3E00"));
                    return (
                      <Fragment key={p.id}>
                      <tr>
                        <td style={td}><span style={{ ...chip(C[j.k][0], C[j.k][1]), padding: "3px 10px" }}>{j.st}</span></td>
                        <th scope="row" style={{ ...td, fontWeight: 700, whiteSpace: "normal" }}>
                          {p.isNew && <span style={{ ...chip("#14407C", "#FFFFFF"), marginRight: "8px", fontSize: "13px" }}>新着</span>}
                          <button type="button" aria-expanded={openId === p.id} onClick={() => { if (openId === p.id) setOpenId(null); else openPerson(t.key, p); }}
                            style={{ font: "inherit", cursor: "pointer", background: "none", border: "none", padding: "4px 0", minHeight: "44px", textAlign: "left", color: "#14407C", fontSize: "16px", fontWeight: 700, textDecoration: "underline" }}>
                            {p.name}
                          </button>
                          {isCrane(t.key) && (
                            <span style={{ ...chip(p.kind ? "#E8EEF7" : "#FBEAE8", p.kind ? "#14407C" : "#A3281E"), marginLeft: "8px", fontSize: "13px" }}>{p.kind ? KIND[p.kind] : "コース未選択"}</span>
                          )}
                          <div style={{ fontSize: "13px", fontWeight: 500, color: "#4A5463" }}>{p.tel}　{via(p)}</div>
                          {p.memo && (
                            <div style={{ marginTop: "4px", fontSize: "13px", fontWeight: 500, color: "#1B2430", background: "#FFF3CF", borderRadius: "4px", padding: "2px 8px", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              メモ：{p.memo}
                            </div>
                          )}
                        </th>
                        <td style={td}>
                          <button type="button" aria-pressed={p.form} disabled={busy} onClick={() => run(() => toggle(p.id, "form", !p.form))} style={ok(p.form)}>
                            {p.form ? "申込書あり" : "申込書待ち"}
                          </button>
                        </td>
                        <td style={td}>
                          <button type="button" aria-pressed={p.paid} disabled={busy} onClick={() => run(() => toggle(p.id, "paid", !p.paid))} style={ok(p.paid)}>
                            {p.paid ? "入金済み" : "入金待ち"}
                          </button>
                        </td>
                        <td style={td}>
                          {confirmId === p.id ? (
                            <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "stretch" }}>
                              <span style={{ fontSize: "13px", fontWeight: 700, color: "#A3281E" }}>本当に？</span>
                              <button type="button" disabled={busy} style={{ ...btn("#A3281E", "#A3281E", "#FFFFFF"), fontSize: "14px", padding: "0 8px" }}
                                onClick={() => {
                                  setConfirmId(null);
                                  if (openId === p.id) setOpenId(null);
                                  run(async () => {
                                    const r = await cancel(p.id, p.name);
                                    setUndo({ id: p.id, name: p.name });
                                    return r;
                                  }, "list", true);
                                }}>
                                キャンセルする
                              </button>
                              <button type="button" onClick={() => setConfirmId(null)} style={{ ...btn("#7C8AA0", "#FFFFFF", "#1B2430"), fontSize: "14px", padding: "0 8px" }}>やめる</button>
                            </div>
                          ) : (
                            <button type="button" disabled={busy} style={btn("#A3281E", "#FFFFFF", "#A3281E")} onClick={() => setConfirmId(p.id)}>
                              キャンセル
                            </button>
                          )}
                        </td>
                      </tr>
                      {openId === p.id && (
                        <tr>
                          <td colSpan={5} style={{ padding: "4px 0 14px", borderBottom: i === rows.length - 1 ? "none" : "1px solid #C9D1DC" }}>
                            <div style={{ position: "sticky", left: 0, maxWidth: "calc(100vw - 88px)" }}>
                              <Detail p={p} st={j.st} crane={isCrane(t.key)} onClose={() => setOpenId(null)} />
                            </div>
                          </td>
                        </tr>
                      )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.7, color: "#4A5463" }}>
            「申込書」「入金」のボタンは、押すたびに切り替わります（間違えたらもう一度押せば戻ります）。キャンセルした方は一覧から消えて席が1つ空きますが、下の「キャンセルした方」からいつでも元に戻せます。
          </p>
          {t.cancelled.length > 0 && (
            <details style={{ borderTop: "1px solid #C9D1DC", paddingTop: "12px" }}>
              <summary style={{ cursor: "pointer", fontSize: "16px", fontWeight: 700, color: "#14407C", minHeight: "32px" }}>キャンセルした方（{t.cancelled.length}人）</summary>
              <ul style={{ listStyle: "none", margin: "10px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                {t.cancelled.map((c) => (
                  <li key={c.id} style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center", justifyContent: "space-between", background: "#F4F6F9", borderRadius: "6px", padding: "8px 12px" }}>
                    <span style={{ fontSize: "15px" }}>
                      <strong>{c.name}</strong> 様　{c.tel}　<span style={{ color: "#4A5463", fontSize: "13px" }}>{c.at} にキャンセル</span>
                    </span>
                    <button type="button" disabled={busy || left <= 0} onClick={() => run(() => restore(c.id, c.name))} style={left <= 0 ? btn("#C9D1DC", "#F4F6F9", "#7C8AA0") : btn("#14407C", "#FFFFFF", "#14407C")}>
                      {left <= 0 ? "満員のため戻せません" : "元に戻す"}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>
    </main>
  );
}

function KindPick({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset style={{ border: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
      <legend style={{ fontSize: "15px", fontWeight: 700, padding: 0, marginBottom: "6px" }}>コース</legend>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {(["c20", "c16"] as const).map((k) => (
          <label key={k} htmlFor={`${id}_${k}`} style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", padding: "0 14px", borderRadius: "4px", cursor: "pointer", fontSize: "16px", fontWeight: 700, border: `2px solid ${value === k ? "#14407C" : "#7C8AA0"}`, background: value === k ? "#E8EEF7" : "#FFFFFF", color: "#14407C" }}>
            <input id={`${id}_${k}`} type="radio" name={id} value={k} checked={value === k} onChange={() => onChange(k)} />
            {KIND[k]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Msg({ r }: { r: Result }) {
  return <p role="status" style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: r.ok ? "#14532D" : "#A3281E" }}>{r.msg}</p>;
}

/** 名前を押したときの詳細とメモ。メモは打つのをやめて少したつと自動で残る */
function Detail({ p, st, crane, onClose }: { p: Person; st: string; crane: boolean; onClose: () => void }) {
  const [memo, setMemoText] = useState(p.memo);
  const [state, setState] = useState<"" | "saving" | "saved" | "error">("");
  const saved = useRef(p.memo);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const save = async (v: string) => {
    if (timer.current) clearTimeout(timer.current);
    if (v === saved.current) return;
    setState("saving");
    try {
      await saveMemo(p.id, v);
      saved.current = v;
      setState("saved");
    } catch {
      setState("error");
    }
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // お名前・電話番号を直す
  const [editing, setEditing] = useState(false);
  const [eName, setEName] = useState(p.name);
  const [eTel, setETel] = useState(p.tel);
  const [eKind, setEKind] = useState<string>(p.kind ?? "");
  const [eMsg, setEMsg] = useState<Result | null>(null);
  const [eBusy, setEBusy] = useState(false);
  const startEdit = () => { setEName(p.name); setETel(p.tel); setEKind(p.kind ?? ""); setEMsg(null); setEditing(true); };
  const submitEdit = async () => {
    setEBusy(true);
    try {
      if (crane && !eKind) { setEMsg({ ok: false, msg: "16時間か20時間か、コースを選んでください。" }); setEBusy(false); return; }
      const r = await saveContact(p.id, eName, eTel, crane ? eKind : undefined);
      setEMsg(r);
      if (r.ok) setEditing(false);
    } catch {
      setEMsg({ ok: false, msg: "保存できませんでした。通信の状態を確かめて、もう一度押してください。" });
    }
    setEBusy(false);
  };

  const files = p.app ? "下のボタンから開けます" : p.form ? "郵送で受け取り済み（原本は事務所）" : "まだ届いていません";
  const link = (href: string, label: string) => (
    <a key={href} href={href} target="_blank" rel="noopener" style={{ ...btn("#14407C", "#FFFFFF", "#14407C"), display: "inline-flex", alignItems: "center", textDecoration: "none" }}>{label}</a>
  );
  const dd = { margin: 0 } as const, dt = { fontWeight: 700, color: "#14407C" } as const;
  return (
    <div style={{ border: "2px solid #14407C", borderRadius: "8px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px", background: "#F7F9FC" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center", justifyContent: "space-between" }}>
        <h3 style={{ margin: 0, fontSize: "20px", fontWeight: 900, color: "#14407C" }}>{p.name} 様</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {!editing && <button type="button" onClick={startEdit} style={btn("#14407C", "#FFFFFF", "#14407C")}>{crane ? "お名前・電話番号・コースを直す" : "お名前・電話番号を直す"}</button>}
          <button type="button" onClick={() => { save(memo); onClose(); }} style={btn("#14407C", "#FFFFFF", "#14407C")}>閉じる</button>
        </div>
      </div>
      {editing && (
        <form
          onSubmit={(e) => { e.preventDefault(); submitEdit(); }}
          style={{ display: "flex", flexWrap: "wrap", gap: "10px 14px", alignItems: "flex-end", background: "#FFFFFF", border: "1px solid #C9D1DC", borderRadius: "6px", padding: "12px 14px" }}
        >
          {crane && (
            <div style={{ flex: "1 1 100%" }}>
              <KindPick id={`e_kind_${p.id}`} value={eKind} onChange={(v) => { setEKind(v); setEMsg(null); }} />
            </div>
          )}
          <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor={`e_name_${p.id}`} style={{ fontSize: "15px", fontWeight: 700 }}>お名前</label>
            <input id={`e_name_${p.id}`} type="text" value={eName} onChange={(e) => { setEName(e.target.value); setEMsg(null); }} style={{ ...input, width: "100%" }} />
          </div>
          <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor={`e_tel_${p.id}`} style={{ fontSize: "15px", fontWeight: 700 }}>電話番号</label>
            <input id={`e_tel_${p.id}`} type="tel" value={eTel} onChange={(e) => { setETel(e.target.value); setEMsg(null); }} style={{ ...input, width: "100%" }} />
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button type="submit" disabled={eBusy} style={{ ...btn("#DDAE35", "#DDAE35", "#14407C"), minHeight: "48px" }}>{eBusy ? "保存しています…" : "保存"}</button>
            <button type="button" onClick={() => { setEditing(false); setEMsg(null); }} style={{ ...btn("#7C8AA0", "#FFFFFF", "#1B2430"), minHeight: "48px" }}>やめる</button>
          </div>
          {p.app && <p style={{ margin: 0, flex: "1 1 100%", fontSize: "13px", color: "#4A5463" }}>※ 申込書の PDF は、申し込んだときの内容のまま作られます（ここで直しても PDF の名前やコースは変わりません）。</p>}
        </form>
      )}
      {eMsg && <p role="status" style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: eMsg.ok ? "#14532D" : "#A3281E" }}>{eMsg.msg}</p>}
      <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px 20px", fontSize: "15px" }}>
        <div><dt style={dt}>電話番号</dt><dd style={dd}>{p.tel}</dd></div>
        <div><dt style={dt}>受付</dt><dd style={dd}>{via(p)}</dd></div>
        <div><dt style={dt}>状況</dt><dd style={dd}>{st}</dd></div>
        <div><dt style={dt}>申込書・写真</dt><dd style={dd}>{files}</dd></div>
        {crane ? (
          <div><dt style={dt}>コース</dt><dd style={{ ...dd, color: p.kind ? undefined : "#A3281E", fontWeight: p.kind ? undefined : 700 }}>{p.kind ? COURSE_LABEL[p.kind] : "まだ選んでいません（「直す」から選べます）"}</dd></div>
        ) : (
          p.app && <div><dt style={dt}>コース</dt><dd style={dd}>{COURSE_LABEL[p.app.course] ?? p.app.course}</dd></div>
        )}
        {p.app?.mail && <div><dt style={dt}>メール</dt><dd style={{ ...dd, overflowWrap: "anywhere" }}>{p.app.mail}</dd></div>}
      </dl>
      {p.app && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {link(`/kanri/files/${p.id}/form`, "申込書のPDFを開く")}
          {p.app.photo > 0 && link(`/kanri/files/${p.app.photo}/file`, "証明写真を見る")}
          {p.app.license.map((id, i) => link(`/kanri/files/${id}/file`, `修了証・免許証の写し${p.app!.license.length > 1 ? i + 1 : ""}`))}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label htmlFor="memo" style={{ fontSize: "15px", fontWeight: 700 }}>メモ（事務所の方だけが見られます）</label>
        <textarea id="memo" rows={4} value={memo}
          onChange={(e) => {
            const v = e.target.value;
            setMemoText(v);
            setState("");
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => save(v), 1000);
          }}
          onBlur={() => save(memo)}
          placeholder="例：1/10 電話あり。申込書は今週中に送るとのこと。会社で振り込み予定。"
          style={{ font: "inherit", fontSize: "16px", lineHeight: 1.7, padding: "10px 12px", border: "1px solid #7C8AA0", borderRadius: "4px", boxSizing: "border-box", width: "100%", resize: "vertical" }} />
        <p role="status" style={{ margin: 0, fontSize: "13px", color: state === "error" ? "#A3281E" : "#4A5463", fontWeight: state === "error" ? 700 : 400 }}>
          {state === "saving" ? "保存しています…" : state === "saved" ? "保存しました。" : state === "error" ? "保存できませんでした。通信の状態を確かめてください。" : "入れたメモは自動で残ります。一覧では名前の下に1行で表示します。"}
        </p>
      </div>
    </div>
  );
}
