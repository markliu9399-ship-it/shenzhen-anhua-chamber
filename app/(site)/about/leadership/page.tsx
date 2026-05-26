import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "领导风采",
};

export default function LeadershipPage() {
  return (
    <PlaceholderPage
      title="领导风采"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "商会概况", href: "/about" },
        { label: "领导风采" },
      ]}
    />
  );
}
