import Link from "next/link";
import { hasBody, showDate, type NewsPost } from "@/lib/news";

/** お知らせのカード。本文のある記事だけ、押すと記事のページへ移る */
export default function NewsCard({ post: p }: { post: NewsPost }) {
  const box = { display: "block", color: "#1B2430", border: "1px solid #C9D1DC", borderRadius: "6px", overflow: "hidden", background: "#FFFFFF" } as const;
  const inner = (
    <>
      <img src={p.image} alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "0" }} />
      <div style={{ padding: "12px 12px 16px" }}>
        <p style={{ margin: "0", fontSize: "14px" }}>{showDate(p.date)}</p>
        <h3 style={{ margin: "4px 0 0", fontSize: "clamp(16px, 1.4vw, 17px)", lineHeight: "1.6", fontWeight: "700", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>{p.title}</h3>
      </div>
    </>
  );
  return hasBody(p) ? (
    <Link className="card" href={`/news/${p.slug}`} style={box}>{inner}</Link>
  ) : (
    <div style={box}>{inner}</div>
  );
}
