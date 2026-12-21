import type { Metadata } from "next";
import ToiawasePage from "@/components/pages/ToiawasePage";

export const metadata: Metadata = { title: "お問い合わせ" };

type Props = { searchParams: Promise<{ kind?: string }> };

/** お問い合わせ。?kind=求人応募 で種類を選んだ状態から始める。 */
export default async function Page({ searchParams }: Props) {
  const { kind } = await searchParams;
  return <ToiawasePage key={kind ?? ""} kind={kind ?? ""} />;
}
