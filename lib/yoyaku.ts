"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { fillForm, type Page } from "./fillForm";
import { sampleTerm, type Schedule, type Term } from "./schedule";

const KEYS = ["name", "kana", "old", "era", "by", "bm", "bd", "tel", "mail", "zip", "pref", "city", "rest", "corp", "czip", "cpref", "ccity", "crest", "ctel", "cfax", "lic", "lkindS", "lkindL", "lera", "ly", "lm", "ld", "lno", "lorg", "receipt", "receiptName"];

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

function blank(): State {
  const o: State = { step: 1, course: "tama", term: null, subsidy: false, agree: false, agree2: false, photo: "", errText: "" };
  KEYS.forEach((k) => {
    o[k] = "";
  });
  return o;
}

/**
 * Web申し込み（見本）：日程を選ぶ → 内容を入力 → 受付。
 * 日程は data/schedule.ts から、いま表示する分だけをサーバーで選んで schedule に入れて渡す。
 * start=2〜4 は確認用に途中の画面から始める（4 は小型移動式クレーン16Hの受付画面）。見本の日程を使う。
 */
export function useYoyaku({ start = 1, schedule }: { start?: number; schedule: Schedule }) {
  const [s, setState] = useState<State>(() => {
    const st = Number(start) || 1;
    const course = st === 4 ? "c16" : "tama";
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
        pick: () => set({ step: 2, term: t, errText: "" }),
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
      const r = new FileReader();
      r.onload = () => set({ photo: r.result });
      r.readAsDataURL(f);
    },
    submit: () => {
      const q = s;
      const need: [string, string][] = [["name", "お名前"], ["kana", "フリガナ"], ["era", "生年月日"], ["by", "生年月日"], ["bm", "生年月日"], ["bd", "生年月日"], ["tel", "電話番号"], ["mail", "メールアドレス"], ["zip", "郵便番号"], ["pref", "都道府県"], ["city", "市区町村"], ["rest", "町名・番地"]];
      if (c16) need.push(["lic", "資格の種類"], [q.lic === "license" ? "lkindL" : "lkindS", "資格の内容"], ["lera", "修了日・取得日"], ["ly", "修了日・取得日"], ["lm", "修了日・取得日"], ["ld", "修了日・取得日"], ["lno", "修了証番号・免許証番号"], ["lorg", "交付した機関"]);
      need.push(["receipt", "領収書の発行"]);
      if (q.receipt === "yes") need.push(["receiptName", "領収書の宛名"]);
      const miss = [...new Set(need.filter(([k]) => !String(q[k]).trim()).map((x) => x[1]))];
      if (miss.length) return set({ errText: "まだ入力されていません：" + miss.join("、") });
      if (!q.agree || !q.agree2) return set({ errText: "「確認」の2つのチェックを入れてください。" });
      set({ step: 3, errText: "" });
    },
  };
  KEYS.forEach((k) => {
    v[k] = s[k];
    v["set_" + k] = (e: Ev) => set({ [k]: e.target.value });
  });
  ["subsidy", "agree", "agree2"].forEach((k) => {
    v["chk_" + k] = (e: ChangeEvent<HTMLInputElement>) => set({ [k]: e.target.checked });
  });

  // 受付画面：入力内容を書き込んだ申込書の見本
  const empty: Page = { t: [], o: [], c: [] };
  v.pa = empty;
  v.pb = empty;
  if (s.step === 3 && s.term) {
    const n = new Date();
    const y = (s.era === "昭和" ? 1925 : 1988) + Number(s.by);
    const md = (n.getMonth() + 1) * 100 + n.getDate();
    const age = s.by ? n.getFullYear() - y - (md < Number(s.bm) * 100 + Number(s.bd) ? 1 : 0) : "";
    const pg = fillForm({ ...s, term: s.term.form, today: [n.getFullYear() - 2018, n.getMonth() + 1, n.getDate()], age, enclosed: true, lkind: s.lic === "license" ? s.lkindL : s.lkindS });
    pg.forEach((p) => p.t.forEach((t) => {
      t.yy = t.y + t.s * 0.36;
    }));
    v.pa = pg[0];
    if (pg[1]) v.pb = pg[1];
  }
  return v;
}
