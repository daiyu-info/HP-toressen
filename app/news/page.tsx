import type { Metadata } from "next";
import NewsListPage from "@/components/pages/NewsListPage";
import { getNews } from "@/lib/news";

export const metadata: Metadata = { title: "お知らせ" };

export default function Page() {
  return <NewsListPage posts={getNews()} />;
}
