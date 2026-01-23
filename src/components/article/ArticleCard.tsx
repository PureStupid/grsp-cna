"use client";

import Link from "next/link";
import Image from "next/image";
import { Article } from "@/data/types";
import { formatCategory, timeAgo } from "@/lib/article";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/${article.category}/${article.slug}`}
      className="flex gap-4 items-start border-b pb-4 hover:bg-muted"
    >
      <div className="w-40 h-24 relative shrink-0">
        <Image
          src={article.coverImage.src}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 40vw, 160px"
          className="object-cover rounded-md"
          loading="lazy"
        />
      </div>

      <div>
        <div className="text-sm font-semibold text-primary">
          {formatCategory(article.category)}
        </div>
        <h2 className="text-lg font-bold text-foreground">{article.title}</h2>
        <div className="text-sm text-muted-foreground mt-1">
          {timeAgo(article.publishedAt)}
        </div>
      </div>
    </Link>
  );
}
