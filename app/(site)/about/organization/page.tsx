import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "组织架构",
};

export default function OrganizationPage() {
  return (
    <PlaceholderPage
      title="组织架构"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "商会概况", href: "/about" },
        { label: "组织架构" },
      ]}
    />
  );
}
