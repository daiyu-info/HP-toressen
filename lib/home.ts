"use client";

import { useState } from "react";

/** トップページ：「講習の日程」の玉掛け／小型移動式クレーンの切り替え */
export function useHome(mitei: boolean) {
  const [course, setCourse] = useState<"tama" | "crane">("tama");
  const v: Record<string, any> = { mitei };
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
