import Link from "next/link";
import { Container } from "./Container";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
};

export function PageHeader({
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-[#f7f7f7]">
      <Container className="py-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-3 text-xs text-muted" aria-label="面包屑">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label}>
                {i > 0 && " / "}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-nav-blue">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-foreground">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="border-l-4 border-nav-blue pl-4 text-2xl font-bold text-nav-blue">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm text-muted">{description}</p>
        )}
      </Container>
    </div>
  );
}
