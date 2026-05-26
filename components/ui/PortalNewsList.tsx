import Link from "next/link";
import type { ArticleListItem } from "@/lib/articles";
import { formatNewsDate } from "@/lib/utils/date";

type PortalNewsListProps = {
  items?: ArticleListItem[] | null;
  baseHref?: string;
  showDot?: boolean;
  emptyText?: string;
};

export function PortalNewsList({
  items,
  baseHref = "/news",
  showDot = true,
  emptyText = "暂无内容",
}: PortalNewsListProps) {
  const list = Array.isArray(items) ? items : [];

  if (list.length === 0) {
    return <p className="py-6 text-center text-sm text-muted">{emptyText}</p>;
  }

  return (
    <ul className="portal-list">
      {list.map((item) => (
        <li key={item.id}>
          <Link href={`${baseHref}/${item.slug}`}>
            <span className="date">[{formatNewsDate(item.date).full}]</span>
            <span className="title">
              {item.isTop && (
                <span className="mr-1 font-bold text-accent-red">[置顶]</span>
              )}
              {showDot && <span className="mr-1 text-nav-blue">·</span>}
              {item.title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
