import AppBar from "@/components/appbar";
import { articles } from "@/data/articles";
import ArticleList from "@/components/article/ArticleList";

export default function AsiaPage() {
  const list = articles
    .filter((a) => a.category === "asia")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

  return (
    <>
      <AppBar />
      <ArticleList title="Asia" articles={list} />
    </>
  );
}
