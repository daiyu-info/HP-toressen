import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsPostPage from "@/components/pages/NewsPostPage";
import { getNews, getNewsPost, hasBody } from "@/lib/news";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNews().filter(hasBody).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getNewsPost(slug)?.title ?? "お知らせ" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();
  return <NewsPostPage post={post} />;
}
