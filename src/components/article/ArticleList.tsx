import ArticleCard from "./ArticleCard";
import { Article } from "@/data/types";

export default function ArticleList({
  title,
  articles,
}: {
  title?: string;
  articles: Article[];
}) {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {title && (
        <h1 className="text-3xl font-bold mb-6 text-center">{title}</h1>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </main>
  );
}
