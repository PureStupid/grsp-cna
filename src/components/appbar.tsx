"use client";

import React, { JSX, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Newspaper, Search, User2 } from "lucide-react";
import { ThemeSwitcher } from "./theme-switcher";

const NAV_ITEMS = [
  { key: "top-stories", label: "Top Stories", href: "/", enabled: true },
  {
    key: "latest-news",
    label: "Latest News",
    href: "/latest-news",
    enabled: false,
  },
  { key: "singapore", label: "Singapore", href: "/singapore", enabled: true },
  { key: "asia", label: "Asia", href: "/asia", enabled: true },
  { key: "east-asia", label: "East Asia", href: "/east-asia", enabled: true },
  {
    key: "commentary",
    label: "Commentary",
    href: "/commentary",
    enabled: true,
  },
  { key: "insider", label: "Insider", href: "/insider", enabled: false },
  { key: "today", label: "TODAY", href: "/today", enabled: false },
  { key: "lifestyle", label: "Lifestyle", href: "/lifestyle", enabled: false },
  { key: "watch", label: "Watch", href: "/watch", enabled: true },
  { key: "listen", label: "Listen", href: "/listen", enabled: false },
];

export default function AppBar(): JSX.Element {
  const pathname = usePathname();
  const [isTop, setIsTop] = useState(true);
  const [allOpen, setAllOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setIsTop(window.scrollY === 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close dropdown on outside click
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setAllOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header className="w-full my-4">
      {/* Top row - visible only at top of page */}
      <div
        className={`w-full bg-background border-b transition-transform duration-300 ease-in-out z-40 ${
          isTop ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <Link
              href="/search"
              aria-label="Search"
              className="flex items-center gap-2"
            >
              <Search />
              <span className="font-semibold">Search</span>
            </Link>
          </div>

          <div className="flex-1 flex justify-center items-center">
            <Link href="/" aria-label="Home" className="pointer-events-auto">
              <Image
                src="/cna.svg"
                alt="Logo"
                width={48}
                height={48}
                className="mx-auto"
              />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="font-semibold flex items-center gap-2">
              <User2 /> Sign In
            </button>
            <button className="font-semibold flex items-center gap-2">
              <Newspaper /> My Feed
            </button>
            <div className="h-6 w-px bg-background mx-2" />
            <div className="text-sm">
              Edition: <strong>Singapore ▾</strong>
            </div>
            <ThemeSwitcher />
          </div>
        </div>
      </div>

      {/* Sticky nav - always visible */}
      <div aria-hidden className="h-20" />
      <nav
        className="fixed left-0 right-0 bg-background z-50 border-b"
        style={{ top: isTop ? "5rem" : 0 }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="relative" ref={wrapperRef}>
            <ul className="flex items-center gap-6 h-14 overflow-x-auto whitespace-nowrap">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === "/" && pathname === "/");
                if (!item.enabled) {
                  return (
                    <li
                      key={item.key}
                      className="text-muted-foreground select-none"
                    >
                      <span className="px-1 py-2 text-sm">{item.label}</span>
                    </li>
                  );
                }
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={`font-semibold px-1 py-2 text-sm ${isActive ? "text-primary border-b-2 border-primary" : "bg-background"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}

              {/* ‘All’ dropdown */}
              <li className="ml-4">
                <button
                  onClick={() => setAllOpen((s) => !s)}
                  aria-expanded={allOpen}
                  className="flex items-center gap-2 text-sm px-1 py-2"
                >
                  All <span className="text-xs">▾</span>
                </button>
              </li>
            </ul>

            {/* full width panel below nav */}
            {allOpen && (
              <div className="absolute left-0 right-0 top-full bg-background shadow-lg border-t border-border py-8">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-7 gap-8">
                  <div>
                    <h4 className="font-semibold mb-3">News</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Top Stories</li>
                      <li>Latest News</li>
                      <li>Asia</li>
                      <li>Singapore</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Watch</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Live TV</li>
                      <li>News Reports</li>
                      <li>Documentaries & Shows</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">TODAY</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Big Read</li>
                      <li>Up Close</li>
                      <li>In Pixels</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Lifestyle</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Entertainment</li>
                      <li>Women</li>
                      <li>Wellness</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Luxury</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Experiences</li>
                      <li>Obsessions</li>
                      <li>People</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Branded Content</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Business Blueprint</li>
                      <li>Health Matters</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">More</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>Newsletters</li>
                      <li>Events & Partnerships</li>
                      <li>Weather</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
