"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { mainNavigation } from "@/config/navigation";
import { Container } from "@/components/ui/Container";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white">
      {/* 顶部信息条 */}
      <div className="border-b border-border bg-[#f7f7f7]">
        <Container>
          <div className="flex h-9 items-center justify-between text-xs text-muted">
            <span>欢迎访问{siteConfig.name}官方网站</span>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="hover:text-nav-blue"
              >
                电话：{siteConfig.contact.phone}
              </a>
              <Link href="/search" className="hover:text-nav-blue">
                站内搜索
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Logo 区 */}
      <Container>
        <div className="flex items-center justify-between py-5">
          <Link href="/" className="flex items-center gap-4">
            <div className="flex h-[72px] w-[72px] items-center justify-center border-2 border-nav-blue bg-nav-blue-light text-2xl font-bold text-nav-blue">
              安
            </div>
            <div>
              <h1 className="text-[26px] font-bold tracking-wide text-foreground-title">
                {siteConfig.name}
              </h1>
              <p className="mt-1 text-sm text-muted">{siteConfig.slogan}</p>
            </div>
          </Link>
          <Link
            href="/service/apply"
            className="hidden border border-nav-blue bg-nav-blue px-5 py-2 text-sm font-bold text-white hover:bg-nav-blue-dark sm:inline-block"
          >
            入会申请
          </Link>
        </div>
      </Container>

      {/* 蓝色导航栏 */}
      <nav className="bg-nav-blue" aria-label="主导航">
        <Container>
          <div className="flex items-center justify-between">
            <ul className="hidden flex-1 lg:flex">
              {mainNavigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`block px-6 py-3.5 text-[15px] font-bold text-white transition-colors ${
                        isActive ? "bg-nav-blue-dark" : "hover:bg-nav-blue-dark/80"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.children && item.children.length > 0 && (
                      <ul className="invisible absolute left-0 top-full z-50 min-w-[200px] border border-border bg-white py-1 opacity-0 shadow-md transition-all group-hover:visible group-hover:opacity-100">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-foreground hover:bg-nav-blue-light hover:text-nav-blue"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="px-4 py-3 text-white lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="菜单"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </Container>
      </nav>

      {menuOpen && (
        <div className="border-b border-border bg-white lg:hidden">
          <Container className="py-2">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-dashed border-border py-3 text-sm font-bold text-foreground last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </div>
      )}
    </header>
  );
}
