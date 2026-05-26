import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `活动 - ${slug}` };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  return (
    <PlaceholderPage
      title="活动详情"
      description={`Slug: ${slug}`}
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "商会活动", href: "/events" },
        { label: "活动详情" },
      ]}
    />
  );
}
