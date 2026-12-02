import Image from "next/image";

function splitHeading(title) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return { primary: title, accent: "" };
  }
  const splitIndex = Math.ceil(words.length / 2);
  return {
    primary: words.slice(0, splitIndex).join(" "),
    accent: words.slice(splitIndex).join(" "),
  };
}

export default function ArticleHero({ article }) {
  const { primary, accent } = splitHeading(article.title);
  const heroSrc = article.featuredImage || article.coverImage;
  const heroAlt = article.featuredAlt || article.coverAlt;

  return (
    <header id="overview" className="w-full scroll-mt-0 bg-white">
      <div className="mx-auto w-full max-w-[1040px] px-5 pt-10 pb-6 sm:px-8 sm:pt-14 sm:pb-8 lg:pt-16 lg:pb-9">
        <h1 className="text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-[#111111] sm:text-[32px] lg:text-[36px]">
          <span>{primary}</span>
          {accent ? <span className="text-[#1DB022]"> {accent}</span> : null}
        </h1>
        <p className="mt-2 max-w-[680px] text-[13px] leading-[1.6] text-[#555555] sm:text-[14px]">
          {article.shortDescription}
        </p>
      </div>

      <div className="relative h-[230px] w-full overflow-hidden bg-gray-100 sm:h-[340px] md:h-[420px] lg:h-[480px] xl:h-[520px]">
        <Image
          src={heroSrc}
          alt={heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
    </header>
  );
}
