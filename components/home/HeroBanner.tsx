"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { BannerItem } from "@/lib/data/mock";
import type { ArticleListItem } from "@/lib/articles";
import { heroBgMap } from "@/lib/data/mock";
import { PortalNewsList } from "@/components/ui/PortalNewsList";
import { Container } from "@/components/ui/Container";
import { formatNewsDate } from "@/lib/utils/date";

type InfoTabId = "gonggao" | "dongtai" | "dangjian";

type HeroBannerProps = {
  banners?: BannerItem[];
  notices?: ArticleListItem[];
  news?: ArticleListItem[];
  partyNews?: ArticleListItem[];
};

const infoTabs: { id: InfoTabId; label: string }[] = [
  { id: "gonggao", label: "通知公告" },
  { id: "dongtai", label: "商会动态" },
  { id: "dangjian", label: "党建动态" },
];

const MORE_HREF: Record<InfoTabId, string> = {
  gonggao: "/news/gonggao",
  dongtai: "/news",
  dangjian: "/news/dangjian",
};

function asNewsList(value: ArticleListItem[] | undefined | null): ArticleListItem[] {
  return Array.isArray(value) ? value : [];
}

function asBanners(value: BannerItem[] | undefined | null): BannerItem[] {
  return Array.isArray(value) && value.length > 0 ? value : [];
}

export function HeroBanner({
  banners: bannersProp,
  notices: noticesProp,
  news: newsProp,
  partyNews: partyNewsProp,
}: HeroBannerProps) {
  const banners = asBanners(bannersProp);
  const notices = asNewsList(noticesProp);
  const news = asNewsList(newsProp);
  const partyNews = asNewsList(partyNewsProp);

  const [slide, setSlide] = useState(0);
  const [infoTab, setInfoTab] = useState<InfoTabId>("gonggao");

  const tabNews = useMemo<Record<InfoTabId, ArticleListItem[]>>(
    () => ({
      gonggao: notices,
      dongtai: news,
      dangjian: partyNews,
    }),
    [notices, news, partyNews],
  );

  const activeTab = infoTabs.some((t) => t.id === infoTab) ? infoTab : "gonggao";

  const displayNews = (tabNews[activeTab] ?? []).slice(0, 8);
  const featured = displayNews[0];

  const safeSlide = banners.length > 0 ? slide % banners.length : 0;
  const current = banners[safeSlide];

  const go = useCallback(
    (i: number) => {
      if (banners.length === 0) return;
      setSlide((i + banners.length) % banners.length);
    },
    [banners.length],
  );

  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => go(safeSlide + 1), 5000);
    return () => clearInterval(t);
  }, [safeSlide, go, banners.length]);

  return (
    <section className="border-b border-border bg-white py-5">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row">
          {/* 左侧 Banner */}
          <div className="relative w-full overflow-hidden border border-border lg:w-[62%]">
            <div className="relative aspect-[16/10] min-h-[280px] bg-[#eee] sm:min-h-[360px]">
              {banners.length > 0 ? (
                <>
                  {banners.map((b, i) => (
                    <div
                      key={b.id}
                      className={`absolute inset-0 transition-opacity duration-700 ${
                        i === safeSlide ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Image
                        src={heroBgMap[b.image] ?? heroBgMap.meeting}
                        alt={b.title}
                        fill
                        className="object-cover"
                        priority={i === 0}
                        sizes="(max-width:1024px) 100vw, 62vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </div>
                  ))}
                  <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.55)] px-5 py-3.5 text-white">
                    <h2 className="text-lg font-bold sm:text-xl">{current?.title}</h2>
                    {current?.subtitle && (
                      <p className="mt-0.5 text-sm">{current.subtitle}</p>
                    )}
                    {current?.link && (
                      <Link
                        href={current.link}
                        className="mt-2 inline-block text-xs text-white/90 underline hover:text-white"
                      >
                        查看详情
                      </Link>
                    )}
                  </div>
                  {banners.length > 1 && (
                    <div className="absolute bottom-14 right-3 flex gap-1.5">
                      {banners.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSlide(i)}
                          className={`h-2.5 w-2.5 rounded-full border border-white/80 ${
                            i === safeSlide ? "bg-white" : "bg-transparent"
                          }`}
                          aria-label={`第${i + 1}张`}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex h-full min-h-[280px] items-center justify-center text-sm text-muted">
                  暂无轮播内容
                </div>
              )}
            </div>
          </div>

          {/* 右侧 资讯中心 */}
          <div className="flex w-full flex-col border border-border lg:w-[38%]">
            <div className="flex items-center justify-between bg-nav-blue px-4 py-2.5">
              <h2 className="text-[15px] font-bold text-white">资讯中心</h2>
              <Link
                href={MORE_HREF[activeTab] ?? "/news"}
                className="text-xs text-white/90 hover:text-white"
              >
                更多 &gt;&gt;
              </Link>
            </div>
            <div className="portal-tabs">
              {infoTabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={activeTab === t.id ? "active" : ""}
                  onClick={() => setInfoTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="min-h-[280px] flex-1 px-3 py-1 sm:px-4">
              {displayNews.length > 0 ? (
                <PortalNewsList items={displayNews} showDot={false} />
              ) : (
                <p className="py-8 text-center text-sm text-muted">暂无资讯</p>
              )}
            </div>
            {featured && (
              <div className="border-t border-border bg-[#fafafa] px-4 py-3">
                <span className="text-xs font-bold text-accent-red">【头条】</span>
                <Link
                  href={`/news/${featured.slug}`}
                  className="mt-1 block text-sm font-bold leading-snug text-foreground hover:text-nav-blue"
                >
                  {featured.title}
                </Link>
                <time className="text-xs text-muted">
                  {formatNewsDate(featured.date).full}
                </time>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
