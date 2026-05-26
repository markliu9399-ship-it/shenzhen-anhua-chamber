import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "商会简介",
};

export default function AboutPage() {
  return (
    <PlaceholderPage
      title="商会简介"
      description="深圳市安化商会简介、发展历程与宗旨使命。"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "商会概况", href: "/about" },
        { label: "商会简介" },
      ]}
    />
  );
}
