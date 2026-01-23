import AppBar from "@/components/appbar";
import { articles } from "@/data/articles";
import ArticleList from "@/components/article/ArticleList";

export default function Page() {
  const sorted = [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <>
      <AppBar />
      <ArticleList title="Top Stories" articles={sorted} />
    </>
  );
}
