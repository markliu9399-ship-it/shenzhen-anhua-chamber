import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export default function ArticleNotFound() {
  return (
    <>
      <PageHeader title="文章未找到" breadcrumbs={[{ label: "首页", href: "/" }, { label: "未找到" }]} />
      <Container className="py-16 text-center">
        <p className="text-muted">该文章不存在或尚未发布。</p>
        <Link href="/news" className="mt-6 inline-block font-bold text-nav-blue hover:underline">
          返回新闻列表
        </Link>
      </Container>
    </>
  );
}
