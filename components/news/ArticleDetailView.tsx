import Image from "next/image";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import type { Article } from "@/payload-types";
import { getMediaUrl } from "@/lib/articles";
import { formatNewsDate, cnDate } from "@/lib/utils/date";
import { getCategoryLabel } from "@/lib/utils/cn";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

type ArticleDetailViewProps = {
  article: Article;
};

export function ArticleDetailView({ article }: ArticleDetailViewProps) {
  const coverUrl = getMediaUrl(article.cover);
  const dateStr = article.publishedAt ?? article.createdAt;
  const { full } = formatNewsDate(dateStr);

  return (
    <>
      <PageHeader
        title={article.title}
        breadcrumbs={[
          { label: "首页", href: "/" },
          { label: "新闻动态", href: "/news" },
          {
            label: getCategoryLabel(article.category),
            href:
              article.category === "gonggao"
                ? "/news/gonggao"
                : article.category === "dangjian"
                  ? "/news/dangjian"
                  : "/news",
          },
          { label: "正文" },
        ]}
      />
      <Container className="py-8">
        <article className="border border-border bg-white">
          <div className="border-b border-border bg-[#fafafa] px-6 py-4 text-sm text-muted">
            <span className="font-bold text-nav-blue">
              {getCategoryLabel(article.category)}
            </span>
            <span className="mx-3">|</span>
            <time dateTime={full}>发布时间：{cnDate(dateStr)}</time>
            {article.isTop && (
              <>
                <span className="mx-3">|</span>
                <span className="font-bold text-accent-red">置顶</span>
              </>
            )}
          </div>

          {coverUrl && (
            <div className="relative aspect-[21/9] w-full border-b border-border">
              <Image
                src={coverUrl}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          )}

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {article.summary && (
              <p className="mb-8 border-l-4 border-nav-blue bg-blue-50 px-4 py-3 text-base leading-relaxed text-foreground-secondary">
                {article.summary}
              </p>
            )}
            <div className="article-content prose prose-slate max-w-none prose-headings:text-navy-deep prose-a:text-nav-blue">
              <RichText data={article.content as SerializedEditorState} />
            </div>
          </div>

          <div className="flex justify-between border-t border-border bg-[#fafafa] px-6 py-4 text-sm">
            <Link href="/news" className="font-bold text-nav-blue hover:underline">
              ← 返回新闻列表
            </Link>
          </div>
        </article>
      </Container>
    </>
  );
}
