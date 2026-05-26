import Link from "next/link";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  enTitle?: string;
  moreHref?: string;
  moreLabel?: string;
  accent?: "default" | "party";
};

export function SectionHeader({
  title,
  subtitle,
  enTitle,
  moreHref,
  moreLabel = "查看更多",
  accent = "default",
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        {enTitle && (
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold tracking-widest text-blue-tech uppercase">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                accent === "party" ? "bg-party-red" : "bg-gold"
              }`}
            />
            {enTitle}
          </span>
        )}
        <h2 className="text-section text-foreground">{title}</h2>
        {subtitle && (
          <p className="mt-4 text-base leading-relaxed text-muted">{subtitle}</p>
        )}
      </div>
      {moreHref && (
        <Link
          href={moreHref}
          className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-[var(--shadow-xs)] transition-all duration-300 hover:border-blue-tech/30 hover:text-blue-tech hover:shadow-[var(--shadow-md)] lg:self-auto"
        >
          {moreLabel}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
