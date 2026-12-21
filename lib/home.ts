"use client";

import { useState } from "react";

/** 講習コースの札とボタン：表示できる日程がないコースは「日程調整中」（グレー）にして、申し込みボタンを出さない */
function panel(mitei: boolean) {
  return {
    mitei,
    open: !mitei,
    badge: mitei ? "日程調整中" : "開講中",
    badgeBg: mitei ? "#E3E8EF" : "#DDAE35",
    badgeFg: mitei ? "#4A5463" : "#14407C",
  };
}

/** トップページ：「講習コース」の玉掛け／小型移動式クレーンの切り替え */
export function useHome(mitei: { tama: boolean; crane: boolean }) {
  const [course, setCourse] = useState<"tama" | "crane">("tama");
  const v: Record<string, any> = { tama: panel(mitei.tama), crane: panel(mitei.crane) };
  (["tama", "crane"] as const).forEach((k) => {
    const on = course === k;
    v["sel_" + k] = on;
    v["is_" + k] = on;
    v["bg_" + k] = on ? "#14407C" : "#FFFFFF";
    v["fg_" + k] = on ? "#FFFFFF" : "#14407C";
    v["pick_" + k] = () => setCourse(k);
  });
  return v;
}
