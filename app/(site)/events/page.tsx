import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "商会活动",
};

export default function EventsPage() {
  return (
    <PlaceholderPage
      title="商会活动"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "商会活动" },
      ]}
    />
  );
}
