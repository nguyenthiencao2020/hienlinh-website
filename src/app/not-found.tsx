import Link from "next/link";

export const metadata = { title: "Không Tìm Thấy Trang" };

const SUGGESTIONS = [
  { href: "/hoat-dong", label: "Lĩnh Vực Hoạt Động" },
  { href: "/tin-tuc", label: "Tin Tức" },
  { href: "/lien-he", label: "Liên Hệ" },
  { href: "/tim-kiem", label: "Tìm Kiếm" },
];

export default function NotFound() {
  return (
    <div className="-mt-(--header-h) bg-gradient-to-b from-brand-sun to-transparent px-6 pb-20 pt-[calc(var(--header-h)+4rem)] text-center">
      <p className="font-heading text-7xl font-bold text-brand-orange">404</p>
      <h1 className="mt-4 text-balance text-3xl font-bold text-brand-green-dark sm:text-4xl">Không tìm thấy trang này</h1>
      <p className="mx-auto mt-4 max-w-lg text-zinc-600">
        Trang có thể đã được đổi tên hoặc gỡ xuống. Bạn về Trang Chủ hoặc chọn một mục bên dưới.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
      >
        Về Trang Chủ
      </Link>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
        {SUGGESTIONS.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="text-brand-green hover:underline">
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
