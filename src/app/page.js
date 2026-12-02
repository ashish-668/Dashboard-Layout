import BlogListing from "@/components/BlogListing";
import { ARTICLES } from "@/data/articles";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <BlogListing articles={ARTICLES} />
    </main>
  );
}
