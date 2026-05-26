import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "在线申请",
};

export default function ApplyPage() {
  return (
    <PlaceholderPage
      title="在线申请"
      description="入会在线申请表单（后期接入）。"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "会员服务", href: "/service/join" },
        { label: "在线申请" },
      ]}
    />
  );
}
