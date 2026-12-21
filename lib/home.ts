"use client";

import { useState } from "react";

/** トップページ：「講習の日程」の玉掛け／小型移動式クレーンの切り替え */
export function useHome(mitei: boolean) {
  const [course, setCourse] = useState<"tama" | "crane">("tama");
  const v: Record<string, any> = {
    mitei,
    open: !mitei,
    // 講習コースの札：日程未定のときはグレーの「日程調整中」
    badgeBg: mitei ? "#E3E8EF" : "#DDAE35",
    badgeFg: mitei ? "#4A5463" : "#14407C",
  };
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
