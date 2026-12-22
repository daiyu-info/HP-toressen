import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "予約台帳",
  robots: { index: false, follow: false },
};

/** 予約台帳（事務所の方専用）の共通の枠 */
export default function KanriLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#EEF2F7", color: "#1B2430", fontFamily: "'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif" }}>
      <header style={{ background: "#14407C", color: "#FFFFFF", padding: "18px 20px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontSize: "18px", fontWeight: 900 }}>堺トレーニングセンター</div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#DDAE35", marginTop: "2px" }}>予約台帳（事務所の方専用）</div>
        </div>
      </header>
      {children}
    </div>
  );
}
