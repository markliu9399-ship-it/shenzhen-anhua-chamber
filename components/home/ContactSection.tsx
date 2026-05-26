import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="border-b border-border bg-white py-8">
      <Container>
        <div className="portal-title-bar">
          <h2>联系我们</h2>
          <Link href="/contact" className="btn-more">
            详情 &gt;&gt;
          </Link>
        </div>
        <div className="grid gap-4 border border-border bg-[#fafafa] p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold text-muted">办公地址</p>
            <p className="mt-2 text-sm leading-relaxed">{contact.address}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-muted">联系电话</p>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="mt-2 block text-sm font-bold text-nav-blue hover:underline"
            >
              {contact.phone}
            </a>
          </div>
          <div>
            <p className="text-xs font-bold text-muted">电子邮箱</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-2 block text-sm font-bold text-nav-blue hover:underline"
            >
              {contact.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-bold text-muted">办公时间</p>
            <p className="mt-2 text-sm">{contact.workHours}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link
            href="/service/apply"
            className="border border-nav-blue bg-nav-blue px-6 py-2 text-sm font-bold text-white hover:bg-nav-blue-dark"
          >
            入会申请
          </Link>
          <Link
            href="/contact"
            className="border border-border bg-white px-6 py-2 text-sm font-bold text-nav-blue hover:bg-nav-blue-light"
          >
            在线留言
          </Link>
        </div>
      </Container>
    </section>
  );
}
