import Link from "next/link";
import type { NewsItem } from "@/lib/data/mock";
import { formatNewsDate } from "@/lib/utils/date";
import { getCategoryLabel } from "@/lib/utils/cn";

type NewsListProps = {
  items: NewsItem[];
  showCategory?: boolean;
  baseHref?: string;
};

export function NewsList({
  items,
  showCategory = false,
  baseHref = "/news",
}: NewsListProps) {
  return (
    <ul className="divide-y divide-border/60">
      {items.map((item) => {
        const { day, month, full } = formatNewsDate(item.date);
        const isParty = item.category === "dangjian";

        return (
          <li key={item.id}>
            <Link
              href={`${baseHref}/${item.slug}`}
              className="group flex gap-5 px-2 py-5 transition-all duration-300 hover:translate-x-1 hover:bg-navy-50/80 sm:px-4"
            >
              <div
                className={`flex shrink-0 flex-col items-center justify-center rounded-xl border px-3 py-2.5 text-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-md ${
                  isParty
                    ? "border-red-100/80 bg-red-50/80 group-hover:border-party-red/30"
                    : "border-navy-100 bg-navy-50 group-hover:border-navy-800/20 group-hover:bg-white"
                } min-w-[60px]`}
              >
                <span
                  className={`text-xl font-bold leading-none ${
                    isParty ? "text-party-red" : "text-navy-800"
                  }`}
                >
                  {day}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                  {month}月
                </span>
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  {showCategory && (
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        isParty
                          ? "bg-red-50 text-party-red"
                          : "bg-navy-100 text-navy-800"
                      }`}
                    >
                      {getCategoryLabel(item.category)}
                    </span>
                  )}
                  {item.isTop && (
                    <span className="inline-flex rounded-md bg-accent-gold-light px-2 py-0.5 text-[11px] font-semibold text-accent-gold">
                      置顶
                    </span>
                  )}
                </div>
                <p className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-navy-800">
                  {item.title}
                </p>
                <time
                  className="mt-2 block text-xs text-muted lg:hidden"
                  dateTime={full}
                >
                  {full}
                </time>
              </div>
              <span
                className="hidden shrink-0 self-center text-lg text-transparent transition-all duration-300 group-hover:text-navy-600 lg:inline"
                aria-hidden
              >
                →
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
