import { fetchPublishedArticles } from "@/lib/articles";
import { getFallbackArticles } from "@/lib/data/news-fallback";
import type { ArticleCategory } from "@/payload/collections/Articles";
import type { ArticleListItem } from "@/lib/articles";

async function loadCategory(category: ArticleCategory, limit = 8): Promise<ArticleListItem[]> {
  const result = await fetchPublishedArticles({ category, limit });
  return result.docs.length > 0 ? result.docs : getFallbackArticles(category);
}

export async function getHomeNewsData() {
  const [notices, news, partyNews, topCombined] = await Promise.all([
    loadCategory("gonggao", 8),
    loadCategory("dongtai", 8),
    loadCategory("dangjian", 8),
    fetchPublishedArticles({ limit: 8 }),
  ]);

  const topNews =
    topCombined.docs.length > 0
      ? topCombined.docs
      : [...getFallbackArticles("gonggao").slice(0, 3), ...getFallbackArticles("dongtai").slice(0, 3)];

  return { notices, news, partyNews, topNews: topNews.slice(0, 8) };
}
