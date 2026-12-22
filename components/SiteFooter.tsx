import Link from "next/link";
import { PRIVACY_FOOTER, PRIVACY_READY } from "@/data/privacy";

/** 全ページのいちばん下（フッター） */
export default function SiteFooter() {
  return (
    <footer style={{ background: "#0C1B34", color: "#FFFFFF", padding: "32px 0" }}>
      <div style={{ width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", fontSize: "14px", lineHeight: "1.8" }}>
        <div>
          堺トレーニングセンター（運営：株式会社大雄工業）
          <br />
          〒590-0152 大阪府堺市南区和田2934-4
          <br />
          TEL{" "}
          <a href="tel:0722926149" style={{ color: "#FFFFFF", fontWeight: "700" }}>072-292-6149</a>
          {PRIVACY_READY && PRIVACY_FOOTER && (
            <>
              <br />
              <Link href="/privacy" style={{ color: "#FFFFFF" }}>個人情報保護方針</Link>
            </>
          )}
        </div>
        <div>
          <a href="https://www.daiyuindustry.jp/" target="_blank" rel="noopener" style={{ display: "inline-block", background: "#FFFFFF", borderRadius: "6px", padding: "10px 14px", lineHeight: "0" }}>
            <img src="/assets/images/daiyu_logo.png" alt="株式会社大雄工業のサイトへ" width="282" height="44" style={{ display: "block", width: "282px", maxWidth: "100%", height: "auto" }} />
          </a>
          <div style={{ marginTop: "8px" }}>© 堺トレーニングセンター</div>
        </div>
      </div>
    </footer>
  );
}
