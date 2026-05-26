import Link from "next/link";
import type { EventItem } from "@/lib/data/mock";
import { cnDate } from "@/lib/utils/date";
import { Container } from "@/components/ui/Container";

type EventsSectionProps = {
  events: EventItem[];
};

export function EventsSection({ events }: EventsSectionProps) {
  const list = events.slice(0, 5);

  return (
    <section id="events" className="border-b border-border bg-white py-8">
      <Container>
        <div className="portal-title-bar">
          <h2>商会活动</h2>
          <Link href="/events" className="btn-more">
            更多 &gt;&gt;
          </Link>
        </div>
        <ul className="portal-list border border-border">
          {list.map((event) => (
            <li key={event.id} className="px-4">
              <Link href={`/events/${event.slug}`}>
                <span className="date">[{cnDate(event.date)}]</span>
                <span className="title">
                  {event.status === "upcoming" && (
                    <span className="mr-1 text-accent-red">[预告]</span>
                  )}
                  {event.title}
                  <span className="ml-2 text-xs text-muted">（{event.location}）</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
