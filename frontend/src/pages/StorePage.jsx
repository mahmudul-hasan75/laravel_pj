import React, { useState, useMemo } from "react";
import { Search, Filter, Grid, List, ShoppingCart, Download } from "lucide-react";
import BookCard from "../components/BookCard";
import { booksData } from "../data/books";
import FilterPage from "./FilterPage"; // ✅ Import

export default function StorePage() {
  const allBooks = [...booksData.featured, ...booksData.free, ...booksData.picks];

  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [view, setView] = useState("grid");

  // ⬇️ New filters state
  const [filters, setFilters] = useState({
    genres: [],
    price: "all",
    rating: 0,
  });

  // filter books by query + filters
  const filteredBooks = useMemo(() => {
    return allBooks.filter((b) => {
      const matchesQuery =
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.author.toLowerCase().includes(query.toLowerCase());

      const matchesGenre =
        filters.genres.length === 0 || filters.genres.includes(b.genre);

      const matchesPrice =
        filters.price === "all" ||
        (filters.price === "free" && b.isFree) ||
        (filters.price === "paid" && !b.isFree);

      const matchesRating = b.rating >= filters.rating;

      return matchesQuery && matchesGenre && matchesPrice && matchesRating;
    });
  }, [query, filters, allBooks]);
    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Sidebar filters */}
                {showFilters && (
        <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 hidden md:block">
          <FilterPage filters={filters} setFilters={setFilters} />
        </aside>
      )}

            {/* Main content */}
            <main className="flex-1 p-6">
                {/* Top bar */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    {/* Search */}
                    <div className="relative flex-1 max-w-lg">
                        <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search books..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-violet-500 focus:outline-none"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        {/* Toggle filters */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                        >
                            <Filter className="w-4 h-4" />
                            {showFilters ? "Hide Filters" : "Show Filters"}
                        </button>

                        {/* View toggle */}
                        <button
                            onClick={() => setView("grid")}
                            className={`p-2 rounded-lg border ${view === "grid"
                                    ? "bg-violet-500 text-white"
                                    : "border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300"
                                }`}
                        >
                            <Grid className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setView("list")}
                            className={`p-2 rounded-lg border ${view === "list"
                                    ? "bg-violet-500 text-white"
                                    : "border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300"
                                }`}
                        >
                            <List className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Results */}
                <p className="text-sm text-gray-500 mb-4">
                    {filteredBooks.length} book(s) found
                </p>

                {view === "grid" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredBooks.map((book) => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredBooks.map((book) => (
                            <div
                                key={book.id}
                                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm flex p-4 gap-4"
                            >
                                {/* Book Image */}
                                <img
                                    src={book.image}
                                    alt={book.title}
                                    className="w-20 h-28 object-cover rounded-md"
                                />

                                {/* Book Details */}
                                <div className="flex flex-col flex-1">
                                    {/* Title & Author */}
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        {book.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        {book.author}
                                    </p>
                                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                        {book.description}
                                    </p>
                                    

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {book.tags?.map((tag, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-1 text-xs bg-violet-100 text-violet-700 dark:bg-violet-800 dark:text-violet-200 rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Footer: Rating + Price + Action */}
                                    <div className="flex items-center justify-between mt-auto">
                                        {/* Rating + Price */}
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1 text-sm font-medium text-yellow-500">
                                                ⭐ {book.rating}
                                            </span>
                                            <span
                                                className={`text-base font-semibold ${book.isFree ? "text-green-600" : "text-violet-600"
                                                    }`}
                                            >
                                                {book.isFree ? "Free" : `$${book.price.toFixed(2)}`}
                                            </span>
                                        </div>

                                        {/* Action button */}
                                        {book.isFree ? (
                                            <button className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition inline-flex items-center gap-2">
                                                <Download className="w-4 h-4" />
                                                Download
                                            </button>
                                        ) : (
                                            <button className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition inline-flex items-center gap-2">
                                                <ShoppingCart className="w-4 h-4" />
                                                Buy Now
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}