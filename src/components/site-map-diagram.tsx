import Link from "next/link";
import { BookIcon, HandshakeIcon, HeartPulseIcon, HomeIcon, LeafIcon, MailIcon, ShieldIcon, UsersIcon } from "@/components/icons";
import type { ComponentType } from "react";

// Sơ đồ các trang của website, dùng ở trang Hướng Dẫn. Khi thêm hoặc bỏ trang,
// sửa danh sách bên dưới. `self: true` = nhân sự tự cập nhật được trong quản trị.
type Leaf = { label: string; href?: string; self?: boolean };
type Branch = Leaf & { Icon: ComponentType<{ className?: string }>; children: Leaf[] };

const PUBLIC: Branch[] = [
  {
    label: "Về Chúng Tôi",
    href: "/about",
    Icon: UsersIcon,
    children: [{ label: "Câu chuyện" }, { label: "Tầm nhìn, Sứ mệnh" }, { label: "Giá trị cốt lõi" }],
  },
  {
    label: "Lĩnh Vực Hoạt Động",
    href: "/hoat-dong",
    Icon: HeartPulseIcon,
    children: [
      { label: "Giáo dục", href: "/hoat-dong/giao-duc" },
      { label: "Y tế", href: "/hoat-dong/y-te" },
      { label: "Lưu trú", href: "/hoat-dong/luu-tru" },
      { label: "Tâm lý", href: "/hoat-dong/tam-ly" },
      { label: "Thiện nguyện", href: "/hoat-dong/thien-nguyen" },
      { label: "Trang riêng từng cơ sở", self: true },
    ],
  },
  {
    label: "Tin Tức",
    href: "/tin-tuc",
    Icon: BookIcon,
    children: [
      { label: "Tin tức mới nhất", href: "/tin-tuc", self: true },
      { label: "Hoạt động nổi bật", href: "/tin-tuc?loai=noi-bat", self: true },
      { label: "Câu chuyện thành công", href: "/tin-tuc?loai=thanh-cong", self: true },
      { label: "Trang riêng từng bài viết", self: true },
    ],
  },
  {
    label: "Tham Gia",
    href: "/tham-gia",
    Icon: HandshakeIcon,
    children: [
      { label: "Đăng ký tình nguyện", href: "/tham-gia#tinh-nguyen" },
      { label: "Quyên góp, ủng hộ", href: "/tham-gia#quyen-gop" },
    ],
  },
  {
    label: "Liên Hệ",
    href: "/lien-he",
    Icon: MailIcon,
    children: [{ label: "Gửi tin nhắn" }, { label: "Bản đồ trụ sở" }, { label: "Danh sách cơ sở", self: true }],
  },
];

const EXTRA: (Leaf & { where: string })[] = [
  { label: "Tìm Kiếm", href: "/tim-kiem", where: "biểu tượng kính lúp trên menu" },
  { label: "Thiệp Yêu Thương", href: "/thiep", where: "nút ở Trang Chủ và cuối trang" },
  { label: "Hướng Dẫn", href: "/huong-dan", where: "chỉ mở bằng đường dẫn" },
];

const ADMIN: (Leaf & { desc: string })[] = [
  { label: "Tổng quan", href: "/admin", desc: "Số bài viết, tin nhắn chưa đọc" },
  { label: "Tin tức", href: "/admin/tin-tuc", desc: "Viết, sửa, xoá bài" },
  { label: "Cơ sở", href: "/admin/co-so", desc: "Thêm, sửa thông tin cơ sở" },
  { label: "Tin nhắn / Đăng ký", href: "/admin/tin-nhan", desc: "Xem người liên hệ, đăng ký" },
];

function Dot() {
  return (
    <span className="mt-[0.45em] h-2.5 w-2.5 shrink-0 rounded-full bg-brand-orange">
      <span className="sr-only">Tự cập nhật được:</span>
    </span>
  );
}

const line = "bg-brand-green/30";
const linkText = "text-brand-green underline-offset-4 hover:underline";

export function SiteMapDiagram() {
  return (
    <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8">
      <div className="flex lg:justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 font-heading font-semibold text-white transition-colors hover:bg-brand-green-dark"
        >
          <HomeIcon className="h-5 w-5" /> Trang Chủ
        </Link>
      </div>
      <div aria-hidden className={`mx-auto hidden h-6 w-0.5 lg:block ${line}`} />

      {/* Máy tính: 5 nhánh ngang. Màn hình nhỏ: cây dọc, đường nối bên trái. */}
      <ul className="ml-6 lg:ml-0 lg:grid lg:grid-cols-5">
        {PUBLIC.map(({ label, href, Icon, children }, i) => (
          <li key={label} className="relative pl-6 pt-5 lg:px-2 lg:pt-6">
            <span
              aria-hidden
              className={`absolute left-0 top-0 w-0.5 lg:hidden ${line} ${i === PUBLIC.length - 1 ? "h-11" : "h-full"}`}
            />
            <span aria-hidden className={`absolute left-0 top-11 h-0.5 w-6 lg:hidden ${line}`} />
            <span
              aria-hidden
              className={`absolute top-0 hidden h-0.5 lg:block ${line} ${i === 0 ? "left-1/2 right-0" : i === PUBLIC.length - 1 ? "left-0 right-1/2" : "inset-x-0"}`}
            />
            <span aria-hidden className={`absolute left-1/2 top-0 hidden h-6 w-0.5 -translate-x-1/2 lg:block ${line}`} />
            <Link
              href={href!}
              className="flex min-h-12 items-center gap-2 rounded-2xl bg-brand-mint px-4 py-2 font-heading text-sm font-semibold leading-snug text-brand-green-dark transition-colors hover:bg-brand-sun lg:min-h-20 lg:flex-col lg:justify-center lg:gap-1 lg:px-2 lg:text-center"
            >
              <Icon className="h-5 w-5 shrink-0 text-brand-green" />
              {label}
            </Link>
            <ul className="mt-3 space-y-1.5 pl-2 text-sm text-zinc-600">
              {children.map((c) => (
                <li key={c.label} className="flex gap-2">
                  {c.self ? <Dot /> : <span aria-hidden className="mt-[0.45em] h-2.5 w-2.5 shrink-0 rounded-full border-2 border-brand-green/30" />}
                  {c.href ? (
                    <Link href={c.href} className={linkText}>
                      {c.label}
                    </Link>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.6fr]">
        <div className="rounded-2xl bg-brand-sun/50 p-5">
          <p className="flex items-center gap-2 font-heading font-semibold text-brand-green-dark">
            <LeafIcon className="h-5 w-5 text-brand-green" /> Trang phụ
          </p>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600">
            {EXTRA.map((e) => (
              <li key={e.label}>
                <Link href={e.href!} className={`font-semibold ${linkText}`}>
                  {e.label}
                </Link>
                : {e.where}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-dashed border-brand-green/30 p-5">
          <p className="flex items-center gap-2 font-heading font-semibold text-brand-green-dark">
            <ShieldIcon className="h-5 w-5 text-brand-green" /> Trang quản trị (cần đăng nhập)
          </p>
          <ul className="mt-3 grid gap-3 text-sm text-zinc-600 sm:grid-cols-2">
            {ADMIN.map((a) => (
              <li key={a.label}>
                <Link href={a.href!} prefetch={false} className={`font-semibold ${linkText}`}>
                  {a.label}
                </Link>
                <span className="block">{a.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 flex gap-2 text-sm text-zinc-600">
        <span aria-hidden className="mt-[0.45em] h-2.5 w-2.5 shrink-0 rounded-full bg-brand-orange" />
        <span>Chấm cam: nhân sự tự cập nhật được trong trang quản trị. Các phần còn lại cần nhờ người phụ trách kỹ thuật.</span>
      </p>
    </div>
  );
}
