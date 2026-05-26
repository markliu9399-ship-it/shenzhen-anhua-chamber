import type { Metadata } from "next";
import { NewsCategoryView } from "@/components/news/NewsCategoryView";
import { getArticlesForPage } from "@/lib/articles-page";

export const metadata: Metadata = {
  title: "商会动态",
};

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const { articles } = await getArticlesForPage("dongtai");

  return (
    <NewsCategoryView
      title="商会动态"
      description="商会最新工作动态与活动资讯。"
      category="dongtai"
      articles={articles}
    />
  );
}
