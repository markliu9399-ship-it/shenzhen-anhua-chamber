import type { NewsItem } from "@/lib/data/mock";
import type { ArticleListItem } from "@/lib/articles";
import type { ArticleCategory } from "@/payload/collections/Articles";
import { notices, newsList, partyNews } from "@/lib/data/mock";

const pools: Record<ArticleCategory, NewsItem[]> = {
  gonggao: notices,
  dongtai: newsList,
  dangjian: partyNews,
  meiti: [],
};

export function mockToListItem(item: NewsItem): ArticleListItem {
  return {
    id: item.id,
    title: item.title,
    slug: item.slug,
    category: item.category as ArticleCategory,
    date: item.date,
    summary: item.summary,
    coverUrl: item.cover,
    isTop: item.isTop,
  };
}

export function getFallbackArticles(category?: ArticleCategory): ArticleListItem[] {
  const list = category ? (pools[category] ?? []) : [...notices, ...newsList, ...partyNews];
  return list.map(mockToListItem);
}
