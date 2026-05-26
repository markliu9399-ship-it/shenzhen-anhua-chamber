import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "站内搜索",
};

export default function SearchPage() {
  return (
    <PlaceholderPage
      title="站内搜索"
      description="全站内容搜索功能将在后期上线。"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "站内搜索" },
      ]}
    />
  );
}
