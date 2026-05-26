import Image from "next/image";
import Link from "next/link";
import type { ArticleListItem } from "@/lib/articles";
import { formatNewsDate } from "@/lib/utils/date";
import { getCategoryLabel } from "@/lib/utils/cn";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import type { ArticleCategory } from "@/payload/collections/Articles";

type NewsCategoryViewProps = {
  title: string;
  description?: string;
  category?: ArticleCategory;
  articles: ArticleListItem[];
  emptyHint?: string;
};

export function NewsCategoryView({
  title,
  description,
  category,
  articles,
  emptyHint = "暂无新闻，请登录后台发布。",
}: NewsCategoryViewProps) {
  const breadcrumbCategory = category ? getCategoryLabel(category) : "新闻动态";

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[
          { label: "首页", href: "/" },
          { label: "新闻动态", href: "/news" },
          { label: breadcrumbCategory },
        ]}
      />
      <Container className="py-8">
        {articles.length === 0 ? (
          <div className="border border-border bg-[#fafafa] px-6 py-16 text-center text-sm text-muted">
            {emptyHint}
            <p className="mt-2">
              <Link href="/admin" className="font-bold text-nav-blue hover:underline">
                进入管理后台
              </Link>
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border border border-border bg-white">
            {articles.map((item) => {
              const { day, month, full } = formatNewsDate(item.date);
              return (
                <li key={item.id} className="flex gap-4 px-4 py-4 transition-colors hover:bg-[#fafafa] sm:px-5">
                  {item.coverUrl && (
                    <Link
                      href={`/news/${item.slug}`}
                      className="relative hidden h-[72px] w-[108px] shrink-0 overflow-hidden border border-border sm:block"
                    >
                      <Image
                        src={item.coverUrl}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="108px"
                      />
                    </Link>
                  )}
                  <div className="flex shrink-0 flex-col items-center justify-center border border-border bg-blue-50 px-2.5 py-2 text-center min-w-[56px]">
                    <span className="text-lg font-bold leading-none text-nav-blue">{day}</span>
                    <span className="mt-0.5 text-[10px] text-muted">{month}月</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={`/news/${item.slug}`} className="group block">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-nav-blue">
                          {getCategoryLabel(item.category)}
                        </span>
                        {item.isTop && (
                          <span className="rounded bg-red-50 px-2 py-0.5 text-[11px] font-bold text-accent-red">
                            置顶
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1 text-base font-bold text-foreground group-hover:text-nav-blue sm:text-lg">
                        {item.title}
                      </h2>
                      {item.summary && (
                        <p className="mt-2 line-clamp-2 text-sm text-muted">{item.summary}</p>
                      )}
                      <time className="mt-2 block text-xs text-muted sm:hidden" dateTime={full}>
                        {full}
                      </time>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </>
  );
}
