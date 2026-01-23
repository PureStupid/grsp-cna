import Image from "next/image";
import { Article } from "@/data/types";
import { formatCategory, formatDate } from "@/lib/article";
import { Share2, Twitter, Facebook, Linkedin } from "lucide-react";

export default function ArticleView({ article }: { article: Article }) {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center">
        <div className="text-sm font-semibold text-primary">
          {formatCategory(article.category)}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mt-3">{article.title}</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
          {article.summary}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="w-full h-105 relative">
            <Image
              src={article.coverImage.src}
              alt={article.title}
              fill
              className="object-cover rounded-md"
            />
          </div>

          <div className="prose prose-neutral mt-6">
            {article.body.map((block, i) => {
              if (block.type === "paragraph")
                return <p key={i}>{block.text}</p>;
              if (block.type === "image")
                return (
                  <figure key={i}>
                    <Image
                      src={block.image.src}
                      alt={block.caption ?? ""}
                      width={block.image.width}
                      height={block.image.height}
                      className="rounded"
                      loading="lazy"
                    />
                    {block.caption && <figcaption>{block.caption}</figcaption>}
                  </figure>
                );
            })}
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="text-sm text-muted-foreground">
              {formatDate(article.publishedAt)}
            </div>

            <div className="flex items-center gap-3">
              <button aria-label="share" className="p-2 rounded border">
                <Share2 />
              </button>
              <button aria-label="twitter" className="p-2 rounded border">
                <Twitter />
              </button>
              <button aria-label="facebook" className="p-2 rounded border">
                <Facebook />
              </button>
              <button aria-label="linkedin" className="p-2 rounded border">
                <Linkedin />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
