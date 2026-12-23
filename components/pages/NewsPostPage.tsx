import Link from "next/link";
import { showDate, type NewsPost } from "@/lib/news";
import SiteFooter from "@/components/SiteFooter";
import InstagramMenuLink from "@/components/InstagramLink";

/** ブログの記事 */
export default function NewsPostPage({ post }: { post: NewsPost }) {
  return (
    <>
    <div id="top" style={{ background: "#FFFFFF", color: "#1B2430", fontFamily: "'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif", overflowWrap: "anywhere" }}>
      <header style={{ background: "#14407C", color: "#FFFFFF" }}>
        <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", paddingTop: "14px", paddingBottom: "14px", display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "0 1 440px", minWidth: "min(100%, 320px)", display: "flex", gap: "12px 16px", alignItems: "center" }}>
            <img src="/assets/images/logo.png" alt="堺トレーニングセンター" style={{ display: "block", flex: "0 1 200px", width: "200px", minWidth: "0", height: "auto" }} />
            <img src="/assets/images/kanban.png" alt="資格の受付 堺建設機械教習所" style={{ display: "block", flex: "0 1 180px", width: "180px", minWidth: "0", height: "auto" }} />
          </div>
        </div>
        <details className="menu sp" style={{ flexDirection: "column", borderTop: "1px solid #5A7BAA" }}>
          <summary style={{ cursor: "pointer", minHeight: "52px", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", fontSize: "17px", fontWeight: "700" }}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DDAE35" strokeWidth="3" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
            メニュー
          </summary>
          <nav aria-label="スマホ用メニュー" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: "0 6px 12px" }}>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</Link>
            <Link href="/#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</Link>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/#news" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
            <InstagramMenuLink />
          </nav>
        </details>
        <nav className="pc" aria-label="メインメニュー" style={{ borderTop: "1px solid #5A7BAA" }}>
          <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", boxSizing: "border-box", padding: "0 6px", display: "flex", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ホーム</Link>
            <Link href="/#course" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講習コース</Link>
            <Link href="/#flow" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>受講までの流れ</Link>
            <Link href="/gaikoku" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>外国籍の方へ</Link>
            <Link href="/joseikin" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>助成金</Link>
            <Link href="/#faq" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>よくある質問</Link>
            <Link href="/teacher" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>講師紹介</Link>
            <Link href="/#news" aria-current="page" style={{ boxShadow: "inset 0 -4px 0 #DDAE35", color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>ブログ</Link>
            <Link href="/#access" style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "15px", fontWeight: "700", minHeight: "48px", padding: "0 14px", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>アクセス</Link>
            <InstagramMenuLink pc />
          </div>
        </nav>
      </header>
      <main>
        <section style={{ background: "#EEF2F7", padding: "clamp(28px, 4vw, 44px) 0" }}>
          <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }}>
            <Link href="/blog" style={{ color: "#14407C", fontWeight: "700", display: "inline-block", padding: "10px 0", fontSize: "15px" }}>ブログの一覧に戻る</Link>
            <p style={{ margin: "4px 0 0", fontSize: "15px" }}>{showDate(post.date)}</p>
            <h1 style={{ margin: "2px 0 0", fontSize: "clamp(26px, 3.6vw, 36px)", lineHeight: "1.4", fontWeight: "900", color: "#14407C", textWrap: "balance", wordBreak: "auto-phrase" }}>{post.title}</h1>
          </div>
        </section>
        <section style={{ background: "#FFFFFF", padding: "clamp(32px, 4vw, 48px) 0" }}>
          <article style={{ width: "100%", maxWidth: "800px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px" }}>
            <img src={post.image} alt="" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "6px" }} />
            {post.body.map((t, i) =>
              typeof t === "string" ? (
                <p key={i} style={{ margin: "0", fontSize: "17px", lineHeight: "2", whiteSpace: "pre-line" }}>{t}</p>
              ) : "video" in t ? (
                <video key={i} src={t.video} poster={t.poster} controls playsInline preload="none" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", background: "#000", borderRadius: "6px" }} />
              ) : (
                <img key={i} src={t.image} alt={t.alt} loading="lazy" style={{ display: "block", width: "100%", maxWidth: "600px", height: "auto", margin: "0 auto", borderRadius: "6px" }} />
              ),
            )}
            <div style={{ borderTop: "1px solid #C9D1DC", paddingTop: "16px" }}>
              <Link href="/blog" style={{ color: "#14407C", fontWeight: "700", display: "inline-block", padding: "10px 0", fontSize: "16px" }}>ブログの一覧に戻る</Link>
            </div>
          </article>
        </section>
      </main>
      <SiteFooter />
      <div className="sp" style={{ position: "sticky", bottom: "0", zIndex: "5", gap: "1px", background: "#FFFFFF", borderTop: "1px solid #FFFFFF" }}>
        <Link href="/toiawase" style={{ flex: "1", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#14407C", color: "#FFFFFF", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>お問い合わせ</Link>
        <Link href="/yoyaku" style={{ flex: "1", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#DDAE35", color: "#14407C", fontSize: "17px", fontWeight: "700", textDecoration: "none" }}>受講を申し込む</Link>
      </div>
    </div>
    </>
  );
}
