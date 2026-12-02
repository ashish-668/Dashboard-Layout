"use client";

import { useState } from "react";
import ArticleCard from "./ArticleCard";

const INITIAL_VISIBLE = 3;
const LOAD_STEP = 3;

export default function BlogListing({ articles }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const visibleArticles = articles.slice(0, visibleCount);
  const hasMore = visibleCount < articles.length;
  const canShowLess = articles.length > INITIAL_VISIBLE && !hasMore;

  const handleToggle = () => {
    if (hasMore) {
      setVisibleCount((prev) => Math.min(prev + LOAD_STEP, articles.length));
    } else {
      setVisibleCount(INITIAL_VISIBLE);
    }
  };

  return (
    <section className="mx-auto w-full max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      {/* Heading Section: Title on left, short description on right */}
      <header className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-start md:justify-between md:gap-8">
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px] lg:text-[42px]">
          <span className="block text-[#111111]">Upholstery Tips,</span>
          <span className="block text-[#1DB022]">Care &amp; Inspiration</span>
        </h1>

        <p className="max-w-[360px] text-[14px] leading-[1.6] text-[#4B5563] sm:text-[15px] md:pt-1">
          Refresh your sofa with the right fabrics, foam, and expert advice plus
          a breakdown of reupholstery costs in Singapore.
        </p>
      </header>

      {/* Responsive Article Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {visibleArticles.map((article, index) => (
          <ArticleCard key={article.slug} article={article} index={index} />
        ))}
      </div>

      {/* Show More / Show Less Button */}
      {articles.length > INITIAL_VISIBLE && (
        <div className="mt-10 flex justify-center sm:mt-12">
          <button
            type="button"
            onClick={handleToggle}
            className="cursor-pointer rounded-full bg-[#1DB022] px-8 py-3 text-[15px] font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#17991C] hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB022] focus-visible:ring-offset-2"
          >
            {hasMore ? "Show More" : canShowLess ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </section>
  );
}
