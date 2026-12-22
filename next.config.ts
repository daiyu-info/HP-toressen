import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Web申し込みで証明写真・修了証の写しを送るため（画面で縮めてから送る）
    serverActions: { bodySizeLimit: "4mb" },
  },
  // 申込書の PDF を作るのに使う画像とフォントを、Vercel に一緒に載せる
  outputFileTracingIncludes: {
    "/kanri/files/[id]/[kind]": ["./public/assets/forms/*.png", "./assets/fonts/*.ttf"],
  },
};

export default nextConfig;
