import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "会员风采",
};

export default function MembersPage() {
  return (
    <PlaceholderPage
      title="会员风采"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "会员服务", href: "/service/join" },
        { label: "会员风采" },
      ]}
    />
  );
}
