import Image from "next/image";
import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/site-config";
import { NewsletterForm } from "./newsletter-form";
import { SocialLinks } from "./social-links";
import { LeafyBackground } from "./leafy-background";
import {
  GlobeIcon,
  HeartIcon,
  LeafIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./icons";

export function SiteFooter() {
  return (
    <footer className="bg-brand-sun text-zinc-300">
      <div className="relative overflow-hidden rounded-t-[2rem] lg:rounded-t-[3.5rem]">
      <LeafyBackground />

      <div className="relative px-6 py-16 text-center text-white">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Đăng Ký Tham Gia Thiện Nguyện &amp; Quyên Góp
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/80">
          Mỗi sự đóng góp là mầm ánh sáng yêu thương gửi tới những người yếu thế.
        </p>
        <Link
          href="/tham-gia"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white hover:bg-brand-orange-dark"
        >
          <HeartIcon className="h-4 w-4" />
          Đăng ký ngay
        </Link>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 border-t border-white/10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/brand/logo-white.webp" alt={SITE.fullName} width={160} height={74} className="h-auto w-40" />
          <p className="mt-3 text-sm font-medium text-brand-orange-light">Nơi Ánh Sáng Chạm Trái Tim</p>
          <p className="mt-4 text-sm text-zinc-300/80">
            Nơi mỗi người đều được sống trong phẩm giá, tình thương và hy vọng.
          </p>
          <div className="mt-5 flex gap-3">
            <SocialLinks className="bg-white/10 text-white" hoverClassName="hover:bg-white/20" />
          </div>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white">
            <LeafIcon className="h-4 w-4 text-brand-orange-light" />
            Liên kết nhanh
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex items-center gap-1 hover:text-white">
                  <span className="text-brand-orange-light">›</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white">
            <PhoneIcon className="h-4 w-4 text-brand-orange-light" />
            Thông tin liên hệ
          </p>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300/80">
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange-light" />
              {SITE.address}
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-brand-orange-light" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0 text-brand-orange-light" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <GlobeIcon className="h-4 w-4 shrink-0 text-brand-orange-light" />
              {SITE.website}
            </li>
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white">
            <MailIcon className="h-4 w-4 text-brand-orange-light" />
            Đăng ký nhận tin
          </p>
          <p className="mt-4 text-sm text-zinc-300/80">
            Đăng ký để nhận những tin tức mới nhất và cùng Hiển Linh lan tỏa những
            điều tử tế.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-4 text-center text-xs text-zinc-400">
        © {new Date().getFullYear()} {SITE.fullName}. Mọi quyền được bảo lưu.
      </div>
      </div>
    </footer>
  );
}
