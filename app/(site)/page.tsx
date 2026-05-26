import {
  HeroBanner,
  QuickEntry,
  ChamberIntro,
  NewsSection,
  EventsSection,
  MembersSection,
  ContactSection,
} from "@/components/home";
import { banners, events, members } from "@/lib/data/mock";
import { getHomeNewsData } from "@/lib/home-news";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { notices, news, partyNews, topNews } = await getHomeNewsData();

  return (
    <>
      <HeroBanner
        banners={banners}
        notices={notices}
        news={news}
        partyNews={partyNews}
      />
      <QuickEntry />
      <NewsSection notices={notices} news={news} partyNews={partyNews} />
      <ChamberIntro />
      <EventsSection events={events} />
      <MembersSection members={members} />
      <ContactSection />
    </>
  );
}
