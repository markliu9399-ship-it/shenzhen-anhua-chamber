import type { ArticleCategory } from "@/payload/collections/Articles";
import { fetchPublishedArticles } from "@/lib/articles";
import { getFallbackArticles } from "@/lib/data/news-fallback";

export async function getArticlesForPage(category?: ArticleCategory) {
  const result = await fetchPublishedArticles({ category, limit: 50 });
  const articles =
    result.docs.length > 0 ? result.docs : getFallbackArticles(category);
  return { articles, fromCms: result.docs.length > 0 };
}
