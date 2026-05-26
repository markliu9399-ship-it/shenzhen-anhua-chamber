import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "入会指南",
};

export default function JoinPage() {
  return (
    <PlaceholderPage
      title="入会指南"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "会员服务", href: "/service/join" },
        { label: "入会指南" },
      ]}
    />
  );
}
