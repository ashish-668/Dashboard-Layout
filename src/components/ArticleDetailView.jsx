"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import ArticleHero from "./ArticleHero";

export default function ArticleDetailView({ article }) {
  const tocItems = useMemo(() => {
    const sectionItems = article.sections
      .filter((section) => section.id !== "conclusion")
      .map((section) => ({
        id: section.id,
        label: section.title,
      }));

    return [{ id: "overview", label: article.title }, ...sectionItems];
  }, [article]);

  const [activeId, setActiveId] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveId("overview");
        return;
      }

      const scrollOffset = window.scrollY + 140;
      const sectionItems = tocItems.slice(1);
      let currentId = "overview";

      for (const item of sectionItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollOffset >= top) {
            currentId = item.id;
          }
        }
      }

      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const scrollToSection = (id) => {
    setActiveId(id);
    if (id === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const TocCard = (
    <nav
      aria-label="Table of content"
      className="rounded-2xl border border-gray-100/80 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
    >
      <h2 className="mb-3 border-b border-gray-100 px-1 pb-3 text-[13px] font-bold text-[#111111]">
        Table of content
      </h2>
      <ul className="space-y-1.5">
        {tocItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full cursor-pointer rounded-md px-3 py-2 text-left text-[12.5px] leading-snug transition-all duration-200 ${
                  isActive
                    ? "bg-[#1DB022] font-medium text-white"
                    : "text-[#555555] hover:bg-gray-50 hover:text-[#111111]"
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <div className="w-full">
      {/* Dynamic Hero Section */}
      <ArticleHero article={article} />

      {/* Article Body & Sticky Table of Contents */}
      <div className="mx-auto w-full max-w-[1040px] px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        {/* Mobile Table of Contents */}
        <div className="mb-8 lg:hidden">{TocCard}</div>

        {/* Main Two-Column Article Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,580px)_295px] lg:justify-between lg:gap-12">
          {/* Left Column: Article Sections */}
          <article className="min-w-0 space-y-9 sm:space-y-10">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-8"
              >
                <h2 className="mb-3.5 text-[20px] font-bold leading-snug text-[#111111] sm:text-[22px]">
                  {section.title}
                </h2>

                {section.image && (
                  <div className="relative mb-3.5 aspect-[1.45/1] w-full overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={section.image}
                      alt={section.imageAlt || section.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 580px"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[13px] leading-[1.65] text-[#555555] sm:text-[13.5px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.highlights && section.highlights.length > 0 && (
                  <div className="mt-3.5 space-y-2 text-[13px] leading-[1.6] text-[#555555] sm:text-[13.5px]">
                    {section.highlights.map((item) => (
                      <p key={item.label}>
                        <strong className="font-bold text-[#111111]">
                          {item.label}:
                        </strong>{" "}
                        {item.text}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Right Column: Sticky Table of Contents */}
          <aside className="hidden lg:sticky lg:top-8 lg:block">{TocCard}</aside>
        </div>
      </div>
    </div>
  );
}
