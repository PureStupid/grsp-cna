import AppBar from "@/components/appbar";
import { articles } from "@/data/articles";
import ArticleList from "@/components/article/ArticleList";

export default function SingaporePage() {
  const list = articles
    .filter((a) => a.category === "singapore")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

  return (
    <>
      <AppBar />
      <ArticleList title="Singapore" articles={list} />
    </>
  );
}
