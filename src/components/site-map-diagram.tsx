import Link from "next/link";
import { BookIcon, GlobeIcon, HandshakeIcon, HeartPulseIcon, HomeIcon, LeafIcon, MailIcon, ShieldIcon, UsersIcon } from "@/components/icons";
import type { ComponentType } from "react";

// Sơ đồ các trang của website, dùng ở trang Hướng Dẫn. Khi thêm hoặc bỏ trang,
// sửa danh sách bên dưới. `self: true` = nhân sự tự cập nhật được trong quản trị.
type Leaf = { label: string; href?: string; self?: boolean };
type Branch = {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  children: Leaf[];
  /** Trang cấp dưới, mở ra từ các mục phía trên. */
  detail?: { label: string; path: string };
};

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
      { label: "Danh sách cơ sở", href: "/hoat-dong#co-so", self: true },
    ],
    detail: { label: "Trang từng cơ sở", path: "/co-so/tên-cơ-sở" },
  },
  {
    label: "Tin Tức",
    href: "/tin-tuc",
    Icon: BookIcon,
    children: [
      { label: "Tin tức mới nhất", href: "/tin-tuc", self: true },
      { label: "Hoạt động nổi bật", href: "/tin-tuc?loai=noi-bat", self: true },
      { label: "Câu chuyện thành công", href: "/tin-tuc?loai=thanh-cong", self: true },
    ],
    detail: { label: "Trang từng bài viết", path: "/tin-tuc/tên-bài" },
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
    children: [{ label: "Gửi tin nhắn" }, { label: "Bản đồ trụ sở" }, { label: "Các cơ sở", self: true }],
  },
];

const EXTRA: { label: string; href: string; where: string }[] = [
  { label: "Tìm Kiếm", href: "/tim-kiem", where: "biểu tượng kính lúp trên menu" },
  { label: "Thiệp Yêu Thương", href: "/thiep", where: "nút ở Trang Chủ, cuối trang, và sau khi gửi biểu mẫu Tham Gia" },
  { label: "Hướng Dẫn", href: "/huong-dan", where: "menu của trang quản trị" },
];

// Đường đi chính của người xem, đúng theo các nút trên website.
const JOURNEYS: { goal: string; steps: string[] }[] = [
  { goal: "Tìm hiểu", steps: ["Trang Chủ", "Lĩnh Vực Hoạt Động", "Một lĩnh vực", "Trang cơ sở"] },
  { goal: "Làm tình nguyện", steps: ["Trang lĩnh vực hoặc cơ sở", "Nút Đồng hành", "Biểu mẫu tình nguyện (chọn sẵn lĩnh vực)", "Lời cảm ơn", "Tạo thiệp"] },
  { goal: "Quyên góp", steps: ["Nút Quyên Góp trên menu", "Biểu mẫu ủng hộ", "Lời cảm ơn", "Tạo thiệp"] },
  { goal: "Đọc tin", steps: ["Trang Chủ hoặc Tin Tức", "Trang bài viết", "Bài viết khác"] },
];

// Nhập ở đâu trong quản trị thì hiện (hoặc nhận) ở đâu trên website.
const ADMIN: { label: string; href: string; dir: string; places: string }[] = [
  { label: "Tin tức", href: "/admin/tin-tuc", dir: "Hiện ở", places: "Trang Chủ, Tin Tức, trang bài viết" },
  { label: "Cơ sở", href: "/admin/co-so", dir: "Hiện ở", places: "Lĩnh Vực Hoạt Động, trang lĩnh vực, trang cơ sở, Liên Hệ" },
  { label: "Tin nhắn / Đăng ký", href: "/admin/tin-nhan", dir: "Nhận từ", places: "biểu mẫu Liên Hệ, tình nguyện, ủng hộ" },
];

function Dot() {
  return (
    <span className="mt-[0.45em] h-2.5 w-2.5 shrink-0 rounded-full bg-brand-orange">
      <span className="sr-only">Tự cập nhật được:</span>
    </span>
  );
}

const boxTitle = "flex items-center gap-2 font-heading font-semibold text-brand-green-dark";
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
        {PUBLIC.map(({ label, href, Icon, children, detail }, i) => (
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
              href={href}
              className="flex min-h-12 items-center gap-2 rounded-2xl bg-brand-mint px-4 py-2 font-heading text-sm font-semibold leading-snug text-brand-green-dark transition-colors hover:bg-brand-sun lg:min-h-20 lg:flex-col lg:justify-center lg:gap-1 lg:px-2 lg:text-center"
            >
              <Icon className="h-5 w-5 shrink-0 text-brand-green" />
              <span>
                {label}
                <span className="block font-sans text-xs font-normal text-zinc-600">{href}</span>
              </span>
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
            {detail && (
              <div className="mt-2 text-sm">
                <span aria-hidden className={`ml-[0.8rem] block h-5 w-0.5 ${line}`} />
                <p className="flex gap-2 rounded-xl border border-brand-green/30 px-2 py-2 text-zinc-700">
                  <Dot />
                  <span>
                    <span className="font-semibold">{detail.label}</span>
                    <span className="block break-words text-xs text-zinc-500">{detail.path}</span>
                  </span>
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-2xl bg-brand-mint/40 p-5">
        <p className={boxTitle}>
          <GlobeIcon className="h-5 w-5 text-brand-green" /> Người xem đi như thế nào
        </p>
        <dl className="mt-3 space-y-4 text-sm">
          {JOURNEYS.map((j) => (
            <div key={j.goal} className="lg:flex lg:items-baseline lg:gap-4">
              <dt className="w-36 shrink-0 font-semibold text-brand-green-dark">{j.goal}</dt>
              <dd className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-zinc-700">
                {j.steps.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    {i > 0 && <span className="font-semibold text-brand-orange-dark">→</span>}
                    <span className="rounded-2xl bg-white px-3 py-1 ring-1 ring-black/5">{step}</span>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.6fr]">
        <div className="rounded-2xl bg-brand-sun/50 p-5">
          <p className={boxTitle}>
            <LeafIcon className="h-5 w-5 text-brand-green" /> Trang phụ
          </p>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600">
            {EXTRA.map((e) => (
              <li key={e.label}>
                <Link href={e.href} className={`font-semibold ${linkText}`}>
                  {e.label}
                </Link>
                : {e.where}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-dashed border-brand-green/30 p-5">
          <p className={boxTitle}>
            <ShieldIcon className="h-5 w-5 shrink-0 text-brand-green" /> Trang quản trị (cần đăng nhập)
          </p>
          <ul className="mt-3 space-y-3 text-sm text-zinc-600">
            {ADMIN.map((a) => (
              <li key={a.label} className="sm:flex sm:gap-4">
                <Link href={a.href} prefetch={false} className={`w-44 shrink-0 font-semibold ${linkText}`}>
                  {a.label}
                </Link>
                <span className="block">
                  <span className="font-semibold text-brand-orange-dark">{a.dir}:</span> {a.places}
                </span>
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
