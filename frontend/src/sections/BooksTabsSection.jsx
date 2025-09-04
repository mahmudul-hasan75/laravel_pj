import React, { useState, useMemo } from "react";
import BookCard from "../components/BookCard";
import { booksData } from "../data/books";

const TABS = [
  { key: "featured", label: "Featured Books" },
  { key: "free", label: "Top Free PDFs" },
  { key: "picks", label: "AI Picks for You" },
];

export default function BooksTabsSection() {
  const [active, setActive] = useState("featured");

  const list = useMemo(() => {
    if (active === "featured") return booksData.featured;
    if (active === "free") return booksData.free;
    return booksData.picks;
  }, [active]);

  return (
    <section className="py-12 bg-[#f7f6ff] dark:bg-gray-900/30">
      <div className="max-w-6xl mx-auto px-4">
        {/* Capsule tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-1 rounded-full bg-[#f3f6ff] dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-1 py-1">
            {TABS.map((t) => {
              const isActive = t.key === active;
              return (
                <button
                  key={t.key}
                  onClick={() => setActive(t.key)}
                  className={[
                    "px-4 py-2 rounded-full text-sm font-semibold transition",
                    isActive
                      ? "bg-white dark:bg-gray-900 shadow text-gray-900 dark:text-gray-100"
                      : "text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50",
                  ].join(" ")}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      </div>
    </section>
  );
}
