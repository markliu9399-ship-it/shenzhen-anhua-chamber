import type { Metadata } from "next";
import { NewsCategoryView } from "@/components/news/NewsCategoryView";
import { getArticlesForPage } from "@/lib/articles-page";

export const metadata: Metadata = {
  title: "党建动态",
};

export const dynamic = "force-dynamic";

export default async function DangjianPage() {
  const { articles } = await getArticlesForPage("dangjian");

  return (
    <NewsCategoryView
      title="党建动态"
      description="商会党支部工作与学习活动。"
      category="dangjian"
      articles={articles}
    />
  );
}
