import { PageHeader } from "./PageHeader";
import { Container } from "./Container";

type PlaceholderPageProps = {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
};

export function PlaceholderPage({
  title,
  description,
  breadcrumbs,
}: PlaceholderPageProps) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
      />
      <Container className="py-12 sm:py-16">
        <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center shadow-[var(--shadow-card)]">
          <p className="text-muted">
            页面框架已就绪，内容将在接入 CMS 后完善。
          </p>
          <p className="mt-2 text-sm text-muted/80">
            当前为 P0 视觉与结构阶段
          </p>
        </div>
      </Container>
    </>
  );
}
