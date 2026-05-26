import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerLinks } from "@/config/navigation";
import { friendLinks } from "@/lib/data/mock";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#ebebeb]">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-base font-bold text-nav-blue">{siteConfig.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              服务会员 · 联结政企 · 促进深圳与安化两地经贸合作
            </p>
          </div>
          {footerLinks.map((g) => (
            <div key={g.title}>
              <h3 className="mb-3 text-sm font-bold text-foreground">{g.title}</h3>
              <ul className="space-y-2">
                {g.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-muted hover:text-nav-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-border pt-6">
          <p className="mb-2 text-xs font-bold text-muted">友情链接</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {friendLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-xs text-muted hover:text-nav-blue"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
      <div className="border-t border-border bg-nav-blue py-4 text-center text-xs text-white/90">
        <Container>
          <p>
            Copyright © {year} {siteConfig.name} 版权所有
            {" · "}
            {siteConfig.icp ? `备案号：${siteConfig.icp}` : "备案号：待开通"}
          </p>
        </Container>
      </div>
    </footer>
  );
}
