import Link from "next/link";
import type { ArticleListItem } from "@/lib/articles";
import { Container } from "@/components/ui/Container";
import { PortalNewsList } from "@/components/ui/PortalNewsList";

type NewsSectionProps = {
  notices?: ArticleListItem[];
  news?: ArticleListItem[];
  partyNews?: ArticleListItem[];
};

function PortalBlock({
  title,
  moreHref,
  items,
  accent,
}: {
  title: string;
  moreHref: string;
  items: ArticleListItem[];
  accent?: "red";
}) {
  return (
    <div className="border border-border bg-white">
      <div className="portal-title-bar px-4 pt-4">
        <h2
          className={
            accent === "red"
              ? "!border-l-accent-red !text-accent-red"
              : ""
          }
        >
          {title}
        </h2>
        <Link href={moreHref} className="btn-more shrink-0">
          更多 &gt;&gt;
        </Link>
      </div>
      <div className="px-4 pb-3">
        <PortalNewsList items={(items ?? []).slice(0, 7)} />
      </div>
    </div>
  );
}

export function NewsSection({
  notices = [],
  news = [],
  partyNews = [],
}: NewsSectionProps) {
  return (
    <section id="news" className="bg-[#f5f5f5] py-8">
      <Container>
        <div className="mb-5 border-b-2 border-nav-blue pb-2">
          <h2 className="inline-block border-l-4 border-nav-blue pl-3 text-xl font-bold text-nav-blue">
            新闻动态
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <PortalBlock title="通知公告" moreHref="/news/gonggao" items={notices} />
          <PortalBlock title="商会动态" moreHref="/news" items={news} />
          <PortalBlock
            title="党建动态"
            moreHref="/news/dangjian"
            items={partyNews}
            accent="red"
          />
        </div>
      </Container>
    </section>
  );
}
