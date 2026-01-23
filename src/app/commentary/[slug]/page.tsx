import AppBar from "@/components/appbar";
import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import ArticleView from "@/components/article/ArticleView";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = "commentary";
  const article = articles.find(
    (a) => a.category === category && a.slug === slug,
  );

  if (!article) notFound();

  return (
    <>
      <AppBar />
      <ArticleView article={article} />
    </>
  );
}
