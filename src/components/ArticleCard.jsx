import Image from "next/image";
import Link from "next/link";

export default function ArticleCard({ article, index = 0 }) {
  return (
    <article
      className="animate-card-in group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out sm:h-[280px] sm:border-transparent sm:bg-transparent sm:shadow-none sm:hover:-translate-y-0.5 sm:hover:border-gray-100/80 sm:hover:bg-white sm:hover:shadow-[0_14px_40px_rgba(0,0,0,0.09)] sm:focus-within:-translate-y-0.5 sm:focus-within:border-gray-100/80 sm:focus-within:bg-white sm:focus-within:shadow-[0_14px_40px_rgba(0,0,0,0.09)] lg:h-[290px]"
      style={{ animationDelay: `${(index % 3) * 70}ms` }}
    >
      <Link
        href={`/articles/${article.slug}`}
        aria-label={`Read ${article.title}`}
        className="flex h-full flex-col focus:outline-none"
      >
        {/* Card Image Layer */}
        <div className="relative h-[210px] w-full shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:h-full">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-all duration-300 ease-out sm:group-hover:scale-105 sm:group-hover:opacity-0 sm:group-focus-within:scale-105 sm:group-focus-within:opacity-0"
            priority={index < 3}
          />
        </div>

        {/* Card Content Layer (always visible on mobile; revealed smoothly on desktop hover/focus) */}
        <div className="relative z-10 flex flex-1 flex-col justify-between bg-white p-6 transition-all duration-300 ease-out sm:absolute sm:inset-0 sm:p-7 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <div>
            <h2 className="mb-2.5 text-[18px] font-bold leading-snug text-[#111111]">
              {article.title}
            </h2>
            <p className="line-clamp-4 text-[14px] leading-[1.6] text-[#555555]">
              {article.shortDescription}
            </p>
          </div>

          <div className="mt-5">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1DB022] transition-colors group-hover:text-[#17991C]">
              Learn More
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                <path d="M6 14L14 6" />
                <path d="M7 6h7v7" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
