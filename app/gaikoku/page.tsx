import type { Metadata } from "next";
import GaikokuPage from "@/components/pages/GaikokuPage";

export const metadata: Metadata = { title: "外国籍の方の玉掛け技能講習" };

export default function Page() {
  return <GaikokuPage />;
}
