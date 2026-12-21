import HomePage from "@/components/pages/HomePage";

type Props = { searchParams: Promise<{ mitei?: string }> };

/** トップページ。確認用に ?mitei=true で「日程未定」の表示にできる。 */
export default async function Page({ searchParams }: Props) {
  const { mitei } = await searchParams;
  return <HomePage mitei={mitei === "true"} />;
}
