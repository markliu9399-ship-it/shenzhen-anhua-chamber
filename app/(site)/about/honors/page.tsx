import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "荣誉资质",
};

export default function HonorsPage() {
  return (
    <PlaceholderPage
      title="荣誉资质"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "商会概况", href: "/about" },
        { label: "荣誉资质" },
      ]}
    />
  );
}
