import { notFound } from "next/navigation";
import ArticleDetailView from "@/components/ArticleDetailView";
import { ARTICLES, getArticleBySlug } from "@/data/articles";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} | Upholstery Tips, Care & Inspiration`,
    description: article.shortDescription,
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col bg-white">
      <ArticleDetailView article={article} />
    </main>
  );
}
