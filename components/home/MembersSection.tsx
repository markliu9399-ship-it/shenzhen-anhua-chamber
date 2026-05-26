import Link from "next/link";
import type { MemberItem } from "@/lib/data/mock";
import { Container } from "@/components/ui/Container";

type MembersSectionProps = {
  members: MemberItem[];
};

export function MembersSection({ members }: MembersSectionProps) {
  return (
    <section id="members" className="bg-[#f5f5f5] py-8">
      <Container>
        <div className="portal-title-bar">
          <h2>会员企业</h2>
          <Link href="/service/members" className="btn-more">
            更多 &gt;&gt;
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 border border-border bg-white p-4 sm:grid-cols-4 lg:grid-cols-4">
          {members.map((m) => (
            <Link
              key={m.id}
              href="/service/members"
              className="flex flex-col items-center border border-dashed border-border px-3 py-5 text-center transition-colors hover:border-nav-blue hover:bg-nav-blue-light"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-nav-blue bg-white text-lg font-bold text-nav-blue">
                {m.name.charAt(0)}
              </div>
              <p className="mt-3 line-clamp-2 text-xs font-bold text-foreground">
                {m.name}
              </p>
              <p className="mt-1 text-[11px] text-muted">{m.industry}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
