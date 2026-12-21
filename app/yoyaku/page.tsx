import type { Metadata } from "next";
import YoyakuPage from "@/components/pages/YoyakuPage";

export const metadata: Metadata = { title: "Web申し込み" };

type Props = { searchParams: Promise<{ start?: string; mitei?: string }> };

/** Web申し込み。確認用に ?start=2〜4 で途中の画面から、?mitei=true で「日程未定」の表示にできる。 */
export default async function Page({ searchParams }: Props) {
  const { start, mitei } = await searchParams;
  return <YoyakuPage start={Number(start) || 1} mitei={mitei === "true"} />;
}
