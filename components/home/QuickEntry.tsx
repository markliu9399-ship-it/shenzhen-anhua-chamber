import Link from "next/link";
import { quickEntries } from "@/lib/data/mock";
import { Container } from "@/components/ui/Container";

export function QuickEntry() {
  return (
    <section className="border-b border-border bg-[#f7f7f7] py-4">
      <Container>
        <ul className="flex flex-wrap justify-center gap-2 sm:gap-0 sm:divide-x sm:divide-border">
          {quickEntries.map((item) => (
            <li key={item.href} className="sm:px-6">
              <Link
                href={item.href}
                className="inline-block px-3 py-1.5 text-sm font-bold text-nav-blue hover:text-nav-blue-dark hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
