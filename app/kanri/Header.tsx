/** 予約台帳の上の帯。right に今日の日付やログアウトを入れる */
export default function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header style={{ background: "#14407C", color: "#FFFFFF" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "14px 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "14px", alignItems: "baseline", flexWrap: "wrap" }}>
          <span style={{ fontSize: "20px", fontWeight: 900 }}>堺トレーニングセンター</span>
          <span style={{ fontSize: "15px", fontWeight: 700, color: "#DDAE35" }}>予約台帳（事務所の方専用）</span>
        </div>
        {right}
      </div>
    </header>
  );
}
