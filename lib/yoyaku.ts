"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { buildForm, type Page } from "./fillForm";
import { submitYoyaku } from "@/app/yoyaku/actions";
import { sampleTerm, type Schedule, type Term } from "./schedule";
import { shrinkImage } from "./shrinkImage";
import { KEYS, missing } from "./yoyakuCheck";
import { PRIVACY_READY } from "@/data/privacy";


/** 「見本を入力する」ボタンで入れる内容 */
const SAMPLE = { name: "堺 太郎", kana: "サカイ タロウ", era: "平成", by: "12", bm: "4", bd: "1", tel: "090-0000-0000", mail: "taro@example.com", zip: "590-0000", pref: "大阪府", city: "堺市南区", rest: "見本町1-2-3", corp: "株式会社見本建設", czip: "590-0000", cpref: "大阪府", ccity: "堺市南区", crest: "見本町4-5-6", ctel: "072-000-0000", cfax: "072-000-0001", receipt: "yes", receiptName: "株式会社見本建設", lic: "skill", lkindS: "玉掛け", lera: "令和", ly: "7", lm: "6", ld: "18", lno: "000123", lorg: "堺トレーニングセンター", subsidy: true, agree: true, agree2: true };

/** コース: [キー, 名前, 時間・料金, 料金] */
const COURSES = [
  ["tama", "玉掛け技能講習", "19時間・26,000円", "26,000円"],
  ["c20", "小型移動式クレーン運転技能講習", "20時間・58,000円", "58,000円"],
  ["c16", "小型移動式クレーン運転技能講習", "16時間・45,000円", "45,000円"],
];

const STATUS_COLOR: Record<string, [string, string]> = {
  空きあり: ["#DDF0E3", "#14532D"],
  残りわずか: ["#FDE9C4", "#7A3E00"],
  満員: ["#E3E8EF", "#4A5463"],
  受付終了: ["#E3E8EF", "#4A5463"],
};

type State = Record<string, any>;
type Ev = ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;

function newToken() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2);
}

function blank(): State {
  const o: State = { step: 1, course: "tama", term: null, subsidy: false, agree: false, agree2: false, agree3: false, photo: "", license: [], errText: "", sending: false, token: newToken(), startedAt: Date.now(), website: "" };
  KEYS.forEach((k) => {
    o[k] = "";
  });
  return o;
}

/**
 * Web申し込み：日程を選ぶ → 内容を入力 → 受付。
 * 日程は data/schedule.ts から、いま表示する分だけをサーバーで選んで schedule に入れて渡す。
 * start=2〜4 は確認用に途中の画面から始める（4 は小型移動式クレーン16Hの受付画面）。見本の日程を使う。
 * live のときは本当に受け付ける（サーバーに送って予約台帳に入れる）。live でないときは見本で、どこにも送らない。
 */
export function useYoyaku({ start = 1, course: first = "tama", schedule, live = false, mailReady = false }: { start?: number; course?: string; schedule: Schedule; live?: boolean; mailReady?: boolean }) {
  const [s, setState] = useState<State>(() => {
    const st = Number(start) || 1;
    const course = st === 4 ? "c16" : st > 1 ? "tama" : first;
    const t: Term = sampleTerm(st === 4 ? "crane" : "tama");
    return { ...blank(), step: Math.min(st, 3), course, term: st > 1 ? t : null, ...(st > 2 ? SAMPLE : {}) };
  });
  const set = (o: State) => setState((prev) => ({ ...prev, ...o }));

  // 画面（ステップ）が変わったらページの上に戻す
  const shown = useRef(s.step);
  useEffect(() => {
    if (shown.current === s.step) return;
    shown.current = s.step;
    window.scrollTo(0, 0);
  }, [s.step]);

  const cs = COURSES.find((c) => c[0] === s.course)!;
  const c16 = s.course === "c16";
  const key = s.course === "tama" ? "tama" : "crane";
  // 選んだコースに表示できる日程がなければ「日程調整中」
  const mitei = schedule.mitei[key];

  const v: Record<string, any> = {
    live,
    sampleMode: !live,
    // 見本では、メールを送れるようになったときの画面を見せる
    mailReady: live ? mailReady : true,
    sending: s.sending,
    licCount: s.license.length,
    website: s.website,
    setWebsite: (e: Ev) => set({ website: e.target.value }),
    mitei,
    ari: !mitei,
    is1: s.step === 1,
    is2: s.step === 2,
    is3: s.step === 3,
    isC16: c16,
    pTama: s.course === "tama",
    pC20: s.course === "c20",
    licSkill: s.lic === "skill",
    licLicense: s.lic === "license",
    wantReceipt: s.receipt === "yes",
    photo: s.photo,
    err: !!s.errText,
    errText: s.errText,
    subsidy: s.subsidy,
    agree: s.agree,
    agree2: s.agree2,
    agree3: s.agree3,
    privacy: PRIVACY_READY,
    courses: COURSES.map(([k, name, sub]) => ({
      name,
      sub,
      on: s.course === k,
      bg: s.course === k ? "#14407C" : "#FFFFFF",
      fg: s.course === k ? "#FFFFFF" : "#14407C",
      pick: () => set({ course: k }),
    })),
    dates: schedule[key].map((t) => {
      const open = t.status !== "満員" && t.status !== "受付終了";
      return {
        from: t.from,
        to: t.to,
        status: t.status,
        bg: (STATUS_COLOR[t.status] ?? STATUS_COLOR["満員"])[0],
        fg: (STATUS_COLOR[t.status] ?? STATUS_COLOR["満員"])[1],
        open,
        full: !open,
        pick: () => set({ step: 2, term: t, errText: "", startedAt: Date.now() }),
      };
    }),
    steps: ["1 日程を選ぶ", "2 内容を入力", "3 受付"].map((label, i) => ({ label, bar: i < s.step ? "#DDAE35" : "#C9D1DC" })),
    selCourse: cs[1] + "（" + cs[2].split("・")[0] + "）",
    selFee: cs[3],
    selDate: s.term ? s.term.from + "〜" + s.term.to : "",
    selDue: s.term ? s.term.due : "",
    selLate: s.term ? s.term.late : false,
    mailTo: s.mail || "",
    back: () => set({ step: 1, errText: "" }),
    reset: () => setState(blank()),
    sample: () => set({ ...SAMPLE, errText: "" }),
    setPhoto: (e: ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      shrinkImage(f, 1000).then((photo) => set({ photo }), () => set({ photo: "", errText: "証明写真を読み込めませんでした。別の写真を選んでください。" }));
    },
    setLicense: (e: ChangeEvent<HTMLInputElement>) => {
      const fs = Array.from(e.target.files || []).slice(0, 4);
      Promise.all(fs.map((f) => shrinkImage(f, 1600))).then((license) => set({ license }), () => set({ license: [], errText: "修了証・免許証の写しを読み込めませんでした。別の写真を選んでください。" }));
    },
    submit: () => {
      const q = s;
      if (q.sending) return;
      const miss = missing(q, q.course);
      if (miss.length) return set({ errText: "まだ入力されていません：" + miss.join("、") });
      if (!q.agree || !q.agree2) return set({ errText: "「確認」の2つのチェックを入れてください。" });
      if (PRIVACY_READY && !q.agree3) return set({ errText: "個人情報保護方針への同意のチェックを入れてください。" });
      if (!live) return set({ step: 3, errText: "" });
      if (!q.photo) return set({ errText: "証明写真を選んでください。" });
      if (c16 && !q.license.length) return set({ errText: "修了証・免許証の写し（両面）を選んでください。" });
      set({ sending: true, errText: "" });
      const fields: Record<string, string> = {};
      KEYS.forEach((k) => { fields[k] = q[k]; });
      submitYoyaku({ token: q.token, course: q.course, term: q.term.key, subsidy: q.subsidy, agree: q.agree, agree2: q.agree2, agree3: q.agree3, fields, photo: q.photo, license: c16 ? q.license : [], website: q.website, elapsed: Date.now() - q.startedAt })
        .then((r) => set(r.ok ? { step: 3, sending: false, errText: "" } : { sending: false, errText: r.msg }))
        .catch(() => set({ sending: false, errText: "送信できませんでした。通信の状態を確かめて、もう一度「この内容で申し込む」を押してください。" }));
    },
  };
  KEYS.forEach((k) => {
    v[k] = s[k];
    v["set_" + k] = (e: Ev) => set({ [k]: e.target.value });
  });
  ["subsidy", "agree", "agree2", "agree3"].forEach((k) => {
    v["chk_" + k] = (e: ChangeEvent<HTMLInputElement>) => set({ [k]: e.target.checked });
  });

  // 受付画面：入力内容を書き込んだ申込書の見本
  const empty: Page = { t: [], o: [], c: [] };
  v.pa = empty;
  v.pb = empty;
  if (s.step === 3 && s.term) {
    const pg = buildForm(s, s.term.form, new Date());
    v.pa = pg[0];
    if (pg[1]) v.pb = pg[1];
  }
  return v;
}
