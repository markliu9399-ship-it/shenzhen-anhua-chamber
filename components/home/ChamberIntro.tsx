import Link from "next/link";
import { aboutIntro } from "@/lib/data/mock";
import { Container } from "@/components/ui/Container";

export function ChamberIntro() {
  return (
    <section id="about" className="border-b border-border bg-white py-8">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="lg:w-2/3">
            <div className="portal-title-bar">
              <h2>商会简介</h2>
              <Link href="/about" className="btn-more">
                更多 &gt;&gt;
              </Link>
            </div>
            <div className="space-y-4 text-sm leading-[1.9] text-foreground">
              {aboutIntro.paragraphs.map((p, i) => (
                <p key={i} className="indent-8">{p}</p>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-4 inline-block text-sm font-bold text-nav-blue hover:underline"
            >
              查看详细介绍 &gt;&gt;
            </Link>
          </div>
          <div className="lg:w-1/3">
            <div className="border border-border bg-[#fafafa]">
              <div className="border-b border-border bg-nav-blue-light px-4 py-2.5">
                <h3 className="text-sm font-bold text-nav-blue">商会概况</h3>
              </div>
              <dl className="divide-y divide-border">
                {aboutIntro.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between px-4 py-3 text-sm"
                  >
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="font-bold text-nav-blue">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
