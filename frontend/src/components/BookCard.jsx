import React from "react";
import { Star, Download, ShoppingCart } from "lucide-react";

export default function BookCard({ book }) {
  const { title, author, rating, isFree, price, image, action } = book;

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
      {/* Image */}
      <div className="relative h-56 w-full">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-gray-100 text-sm font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          {rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{author}</p>

        <div className="flex items-center justify-between">
          <span className="text-[#8b5cf6] font-semibold">
            {isFree ? "Free" : `$${price.toFixed(2)}`}
          </span>

          {action === "download" ? (
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              <Download className="w-4 h-4" />
              Download
            </button>
          ) : (
            <button className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition inline-flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
