"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MAIN_NAV, SITE } from "@/lib/site-config";
import { HeartIcon, SearchIcon } from "./icons";

function isActive(pathname: string, href: string) {
  // Trang từng cơ sở (/co-so/...) nằm trong mục Lĩnh Vực Hoạt Động.
  if (href === "/hoat-dong" && pathname.startsWith("/co-so/")) return true;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  // Thanh menu nổi: viên trắng bo tròn trên nền trong suốt. Hero tự kéo lên nằm
  // dưới menu bằng chiều cao --header-h (globals.css).
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="pointer-events-none sticky top-0 z-40 h-(--header-h) px-3 pt-3 lg:pt-4"
    >
      <div className="pointer-events-auto mx-auto flex h-full max-w-[79rem] items-center justify-between gap-4 rounded-full bg-white/95 pl-5 pr-3 shadow-lg shadow-brand-green-dark/10 ring-1 ring-black/5 sm:pr-5">
        <Link href="/" className="transition-transform hover:scale-[1.03]">
          <Image
            src="/brand/logo.webp"
            alt={SITE.fullName}
            width={160}
            height={74}
            priority
            className="h-10 w-auto lg:h-12"
          />
        </Link>
        <nav className="hidden items-center gap-5 whitespace-nowrap text-sm xl:gap-7 font-medium text-brand-brown lg:flex">
          {MAIN_NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                // Tin Tức đọc ?loai, ?page nên không được tải sẵn như trang tĩnh.
                prefetch={item.href === "/tin-tuc" || null}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 transition-colors hover:text-brand-green after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-brand-green after:transition-all after:duration-300 hover:after:w-full ${
                  active ? "text-brand-green after:w-full" : "after:w-0"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/tim-kiem"
            aria-label="Tìm kiếm"
            className="text-zinc-500 transition-transform hover:scale-110 hover:text-brand-green"
          >
            <SearchIcon className="h-5 w-5" />
          </Link>
          <Link
            href="/tham-gia#quyen-gop"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-orange px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:scale-105 hover:bg-brand-orange-dark hover:shadow-lg hover:shadow-brand-orange/30"
          >
            <HeartIcon className="h-3.5 w-3.5" />
            Quyên Góp
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            onClick={() => setOpenPath(menuOpen ? null : pathname)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <nav
        className={`mx-auto mt-2 max-w-[79rem] rounded-3xl bg-white shadow-xl shadow-brand-green-dark/15 ring-1 ring-black/5 transition duration-200 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="p-3">
          {MAIN_NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={item.href === "/tin-tuc" || null}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active ? "bg-brand-green/10 text-brand-green" : "text-brand-brown hover:bg-zinc-50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
