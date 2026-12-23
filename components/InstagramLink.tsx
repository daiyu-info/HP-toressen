/** インスタグラム（@sakai_training_center） */
export const INSTAGRAM_URL = "https://www.instagram.com/sakai_training_center/";

/** インスタグラムのマーク（線だけの簡単な形） */
export function InstagramIcon({ size = 22, color = "#FFFFFF" }: { size?: number; color?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill={color} stroke="none" />
    </svg>
  );
}

/** 上のメニューに置くインスタグラムへのリンク（pc は右はしに寄せる） */
export default function InstagramMenuLink({ pc = false }: { pc?: boolean }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener"
      style={{ marginLeft: pc ? "auto" : undefined, color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}
    >
      <InstagramIcon />
      Instagram
    </a>
  );
}
