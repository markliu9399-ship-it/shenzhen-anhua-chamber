import type { Metadata } from "next";
import { NewsCategoryView } from "@/components/news/NewsCategoryView";
import { getArticlesForPage } from "@/lib/articles-page";

export const metadata: Metadata = {
  title: "通知公告",
};

export const dynamic = "force-dynamic";

export default async function GonggaoPage() {
  const { articles } = await getArticlesForPage("gonggao");

  return (
    <NewsCategoryView
      title="通知公告"
      category="gonggao"
      articles={articles}
    />
  );
}
