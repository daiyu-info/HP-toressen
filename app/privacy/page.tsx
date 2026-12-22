import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivacyPage from "@/components/pages/PrivacyPage";
import { PRIVACY_READY } from "@/data/privacy";

export const metadata: Metadata = {
  title: "個人情報保護方針",
  // 公開前の下書き（?preview=1）は検索に出さない
  robots: PRIVACY_READY ? undefined : { index: false, follow: false },
};

type Props = { searchParams: Promise<{ preview?: string }> };

/** 個人情報保護方針。data/privacy.ts の PRIVACY_READY が false のあいだは ?preview=1 でだけ見られる */
export default async function Page({ searchParams }: Props) {
  const { preview } = await searchParams;
  if (!PRIVACY_READY && preview !== "1") notFound();
  return <PrivacyPage draft={!PRIVACY_READY} />;
}
