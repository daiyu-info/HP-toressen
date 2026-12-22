"use client";

import { useState, type ChangeEvent } from "react";
import { PRIVACY_READY } from "@/data/privacy";

const KEYS = ["kind", "age", "years", "other", "body", "name", "kana", "corp", "tel", "mail"] as const;
export const QUALS = [
  "玉掛け",
  "小型移動式クレーン",
  "移動式クレーン運転士",
  "クレーン・デリック運転士",
  "床上操作式クレーン",
  "車両系建設機械（整地・運搬・積込み用及び掘削用）",
  "フォークリフト",
];

type State = Record<string, any>;

function blank(kind: string): State {
  const o: State = { kind, sent: false, err: "", agree: false };
  KEYS.forEach((k) => {
    if (k !== "kind") o[k] = "";
  });
  QUALS.forEach((_, i) => {
    o["q" + i] = false;
  });
  return o;
}

/** お問い合わせフォーム（見本：送信はせず、受付画面を表示するだけ） */
export function useToiawase(initialKind: string) {
  const [s, setState] = useState<State>(() => blank(initialKind));
  const set = (o: State) => setState((prev) => ({ ...prev, ...o }));
  const kyu = s.kind === "求人応募";
  const picked = QUALS.filter((_, i) => s["q" + i]).concat(s.other ? [s.other] : []);

  const v: Record<string, any> = {
    isKyujin: kyu,
    bodyReq: !kyu,
    sent: s.sent,
    notSent: !s.sent,
    err: !!s.err,
    errText: s.err,
    agree: s.agree,
    qualText: picked.join("、"),
  };
  KEYS.forEach((k) => {
    v[k] = s[k];
    v["set_" + k] = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set({ [k]: e.target.value });
  });
  QUALS.forEach((_, i) => {
    v["q" + i] = s["q" + i];
    v["chk_q" + i] = (e: ChangeEvent<HTMLInputElement>) => set({ ["q" + i]: e.target.checked });
  });
  v.chk_agree = (e: ChangeEvent<HTMLInputElement>) => set({ agree: e.target.checked });
  v.send = () => {
    const miss: string[] = [];
    if (!s.kind) miss.push("お問い合わせの種類");
    if (kyu && !s.age) miss.push("年齢");
    if (kyu && picked.length === 0) miss.push("保有資格");
    [["name", "お名前"], ["tel", "電話番号"], ["mail", "メールアドレス"]].forEach((x) => {
      if (!s[x[0]]) miss.push(x[1]);
    });
    if (!kyu && !s.body) miss.push("お問い合わせ内容");
    if (!s.agree) miss.push(PRIVACY_READY ? "個人情報保護方針への同意" : "個人情報の取り扱いへの同意");
    if (miss.length) {
      set({ err: "入力されていない項目があります：" + miss.join("、") });
      return;
    }
    set({ sent: true, err: "" });
    window.scrollTo(0, 0);
  };
  v.reset = () => setState(blank(initialKind));
  return v;
}
