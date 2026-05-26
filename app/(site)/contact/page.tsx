import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "联系我们",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageHeader
        title="联系我们"
        description="欢迎来电咨询、到访交流或在线留言。"
        breadcrumbs={[
          { label: "首页", href: "/" },
          { label: "联系我们" },
        ]}
      />
      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="text-lg font-bold">联系方式</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-muted">办公地址</dt>
                <dd className="mt-1 font-medium">{contact.address}</dd>
              </div>
              <div>
                <dt className="text-muted">联系电话</dt>
                <dd className="mt-1">
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="font-medium text-primary hover:underline">
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">传真</dt>
                <dd className="mt-1 font-medium">{contact.fax}</dd>
              </div>
              <div>
                <dt className="text-muted">电子邮箱</dt>
                <dd className="mt-1">
                  <a href={`mailto:${contact.email}`} className="font-medium text-primary hover:underline">
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">邮政编码</dt>
                <dd className="mt-1 font-medium">{contact.zip}</dd>
              </div>
              <div>
                <dt className="text-muted">办公时间</dt>
                <dd className="mt-1 font-medium">{contact.workHours}</dd>
              </div>
            </dl>
            <Link
              href="/service/apply"
              className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
            >
              入会申请
            </Link>
          </div>
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-dashed border-border bg-primary-light/30">
            <p className="text-sm text-muted">地图展示区域（后期接入）</p>
          </div>
        </div>
      </Container>
    </>
  );
}
