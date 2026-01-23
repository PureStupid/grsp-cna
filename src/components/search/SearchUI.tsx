"use client";

import React, { useEffect, useMemo, useState } from "react";
import { articles } from "@/data/articles";
import { videos } from "@/data/videos";
import { Article, Video, Category } from "@/data/types";
import Image from "next/image";
import Link from "next/link";

type ContentItem = Article | Video;

function formatRelativeTime(iso: string) {
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export default function SearchUI() {
  const allItems = useMemo<ContentItem[]>(() => [...articles, ...videos], []);
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [results, setResults] = useState<ContentItem[]>(allItems);
  const [sortRecent, setSortRecent] = useState(true);
  const [filterArticle, setFilterArticle] = useState(true);
  const [filterVideo, setFilterVideo] = useState(true);
  const CATEGORIES: Category[] = [
    "world",
    "singapore",
    "asia",
    "east-asia",
    "commentary",
    "watch",
  ];
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(
    new Set(CATEGORIES),
  );
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  // debounce input
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  // perform search when debounced or filters change
  useEffect(() => {
    const q = debounced.toLowerCase();
    const items = allItems.filter((it) => {
      if (it.type === "article" && !filterArticle) return false;
      if (it.type === "video" && !filterVideo) return false;
      if (!selectedCategories.has(it.category)) return false;
      if (!q) return true;
      return (
        it.title.toLowerCase().includes(q) ||
        it.summary.toLowerCase().includes(q)
      );
    });

    items.sort((a, b) => {
      const ta = new Date(a.publishedAt).getTime();
      const tb = new Date(b.publishedAt).getTime();
      return sortRecent ? tb - ta : ta - tb;
    });

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResults(items);
  }, [
    debounced,
    filterArticle,
    filterVideo,
    sortRecent,
    allItems,
    selectedCategories,
  ]);

  function clearFilters() {
    setFilterArticle(true);
    setFilterVideo(true);
    setSortRecent(true);
    setSelectedCategories(new Set(CATEGORIES));
    setPage(1);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <section className="lg:col-span-3">
        <div className="mb-6">
          <div className="relative">
            <input
              className="w-full rounded-md border px-4 py-3 placeholder:text-muted-foreground"
              placeholder="Search Keywords, topics and more..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>

        <div className="mb-4 text-sm text-muted-foreground">
          {(() => {
            const total = results.length;
            const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
            const end = Math.min(total, page * PAGE_SIZE);
            return (
              <>
                <span className="font-semibold">
                  Showing {start} - {end}
                </span>
                <span className="ml-1"> of {total}</span>
              </>
            );
          })()}
        </div>

        <div className="space-y-6">
          {results
            .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
            .map((item: ContentItem) =>
              item.type === "article" ? (
                <Link
                  key={item.id}
                  href={`/${item.category}/${item.slug}`}
                  className="flex items-start gap-4 border-b pb-4"
                >
                  <Image
                    src={
                      (item as Article).coverImage.src ||
                      (item as unknown as Video).thumbnail.src
                    }
                    width={144}
                    height={96}
                    alt={String(item.title)}
                    className="w-36 h-24 object-cover rounded"
                  />
                  <div className="flex-1">
                    <div className="text-sm text-primary font-medium mb-1 capitalize">
                      {item.category}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                    <div className="text-sm text-muted-foreground">
                      {formatRelativeTime(item.publishedAt)}
                    </div>
                  </div>
                </Link>
              ) : (
                <article
                  key={item.id}
                  className="flex items-start gap-4 border-b pb-4"
                >
                  <Image
                    src={(item as Video).thumbnail.src}
                    width={144}
                    height={96}
                    alt={String(item.title)}
                    className="w-36 h-24 object-cover rounded"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <div className="text-sm text-primary font-medium mb-1 capitalize">
                      {item.category}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                    <div className="text-sm text-muted-foreground">
                      {formatRelativeTime(item.publishedAt)}
                    </div>
                  </div>
                </article>
              ),
            )}
        </div>

        {results.length > PAGE_SIZE && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {page} of{" "}
              {Math.max(1, Math.ceil(results.length / PAGE_SIZE))}
            </div>
            <div className="flex items-center gap-2">
              <button
                className="px-3 py-1 border rounded disabled:opacity-50"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Previous
              </button>
              <button
                className="px-3 py-1 border rounded disabled:opacity-50"
                onClick={() =>
                  setPage((p) =>
                    Math.min(Math.ceil(results.length / PAGE_SIZE), p + 1),
                  )
                }
                disabled={page >= Math.ceil(results.length / PAGE_SIZE)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      <aside className="lg:col-span-1">
        <div className="sticky top-24">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-xl font-semibold">Sort</h4>
          </div>

          <div className="space-y-2 mb-4 border rounded p-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={sortRecent}
                onChange={() => {
                  setSortRecent(true);
                  setPage(1);
                }}
              />
              <span className="ml-2">Most Recent</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={!sortRecent}
                onChange={() => {
                  setSortRecent(false);
                  setPage(1);
                }}
              />
              <span className="ml-2">Oldest to Newest</span>
            </label>
          </div>

          <div className="flex justify-between items-center mb-2">
            <h4 className="text-xl font-semibold">Filter</h4>
            <button className="text-primary" onClick={clearFilters}>
              Clear
            </button>
          </div>

          <div className="space-y-2 border rounded p-4">
            <div className="font-medium mb-2">Content Type</div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filterArticle}
                onChange={(e) => {
                  setFilterArticle(e.target.checked);
                  setPage(1);
                }}
              />
              <span className="ml-2">Article</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filterVideo}
                onChange={(e) => {
                  setFilterVideo(e.target.checked);
                  setPage(1);
                }}
              />
              <span className="ml-2">Video</span>
            </label>
          </div>

          <div className="mt-4 space-y-2 border rounded p-4">
            <div className="font-medium mb-2">Category</div>
            <div className="grid grid-cols-1 gap-2">
              {CATEGORIES.map((cat) => (
                <label key={cat} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedCategories.has(cat)}
                    onChange={(e) => {
                      const next = new Set(selectedCategories);
                      if (e.target.checked) next.add(cat);
                      else next.delete(cat);
                      setSelectedCategories(next);
                      setPage(1);
                    }}
                  />
                  <span className="ml-2 capitalize">
                    {cat.replace("-", " ")}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
