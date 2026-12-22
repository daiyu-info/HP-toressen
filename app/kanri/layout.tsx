import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "予約台帳",
  robots: { index: false, follow: false },
};

/** 予約台帳（事務所の方専用）の共通の枠 */
export default function KanriLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#EEF2F7", color: "#1B2430", fontFamily: "'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif" }}>
      {children}
    </div>
  );
}
