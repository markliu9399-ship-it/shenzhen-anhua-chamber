import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "资源对接",
};

export default function ResourcePage() {
  return (
    <PlaceholderPage
      title="资源对接"
      description="招商引资、项目合作与供需信息。"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "资源对接" },
      ]}
    />
  );
}
