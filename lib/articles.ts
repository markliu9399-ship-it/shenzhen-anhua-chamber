import type { Article, Media } from "@/payload-types";
import type { ArticleCategory } from "@/payload/collections/Articles";
import { getPayload } from "@/lib/payload";

export type ArticleListItem = {
  id: string;
  title: string;
  slug: string;
  category: ArticleCategory;
  date: string;
  summary?: string | null;
  coverUrl?: string;
  isTop?: boolean;
};

export function getMediaUrl(media: Media | string | number | null | undefined): string | undefined {
  if (!media || typeof media === "string" || typeof media === "number") {
    return undefined;
  }
  return media.url ?? undefined;
}

export function toListItem(doc: Article): ArticleListItem {
  return {
    id: String(doc.id),
    title: doc.title,
    slug: doc.slug,
    category: doc.category as ArticleCategory,
    date: doc.publishedAt ?? doc.createdAt,
    summary: doc.summary,
    coverUrl: getMediaUrl(doc.cover),
    isTop: doc.isTop ?? false,
  };
}

type FetchArticlesOptions = {
  category?: ArticleCategory;
  limit?: number;
  page?: number;
};

export async function fetchPublishedArticles(options: FetchArticlesOptions = {}) {
  const { category, limit = 20, page = 1 } = options;

  try {
    const payload = await getPayload();

    const result = await payload.find({
      collection: "articles",
      where: {
        status: { equals: "published" },
        ...(category ? { category: { equals: category } } : {}),
      },
      sort: ["-isTop", "-publishedAt"],
      limit,
      page,
      depth: 1,
    });

    return {
      docs: result.docs.map((doc) => toListItem(doc as Article)),
      totalDocs: result.totalDocs,
      totalPages: result.totalPages,
      page: result.page,
    };
  } catch (error) {
    console.error("[fetchPublishedArticles]", error);
    return {
      docs: [] as ArticleListItem[],
      totalDocs: 0,
      totalPages: 0,
      page: 1,
    };
  }
}

export async function fetchArticleBySlug(slug: string) {
  try {
    const payload = await getPayload();

    const result = await payload.find({
      collection: "articles",
      where: {
        slug: { equals: slug },
        status: { equals: "published" },
      },
      limit: 1,
      depth: 1,
    });

    return (result.docs[0] as Article | undefined) ?? null;
  } catch (error) {
    console.error("[fetchArticleBySlug]", error);
    return null;
  }
}

export async function fetchAllArticleSlugs() {
  try {
    const payload = await getPayload();
    const result = await payload.find({
      collection: "articles",
      where: { status: { equals: "published" } },
      limit: 500,
      depth: 0,
    });
    return result.docs.map((d) => d.slug);
  } catch {
    return [];
  }
}
