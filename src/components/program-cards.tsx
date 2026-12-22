import Image from "@/components/fade-image";
import Link from "next/link";
import { LeafIcon } from "@/components/icons";
import { PhotoMorph } from "@/components/photo-morph";
import { Reveal } from "@/components/reveal";
import { PROGRAM_FALLBACK_IMAGES, PROGRAM_ICONS, PROGRAM_TAGLINES } from "@/lib/program-images";
import type { Program } from "@/lib/types";

const Arrow = () => <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>;

// Bố cục 5 lĩnh vực dùng chung cho Trang Chủ và Lĩnh Vực Hoạt Động: thẻ đầu
// lớn chiếm 2 hàng bên trái, các thẻ còn lại xếp lưới 2 cột bên phải.
export function ProgramCards({ programs }: { programs: Program[] }) {
  if (!programs.length) {
    return (
      <p className="mt-10 text-sm text-zinc-500">
        Chưa có dữ liệu — cấu hình Supabase để hiển thị các mảng hoạt động.
      </p>
    );
  }

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-[1.05fr_1fr_1fr]">
      {programs.map((program, i) => {
        const Icon = PROGRAM_ICONS[program.slug] ?? LeafIcon;
        const image = program.cover_image_url || PROGRAM_FALLBACK_IMAGES[program.slug] || "/images/hero-page.webp";
        const tagline = PROGRAM_TAGLINES[program.slug];
        const number = String(i + 1).padStart(2, "0");
        const href = `/hoat-dong/${program.slug}`;

        if (i === 0) {
          return (
            <Reveal key={program.id} className="md:col-span-2 xl:col-span-1 xl:row-span-2">
              <Link
                href={href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-brand-green to-brand-green-dark text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-green/25 md:flex-row xl:flex-col"
              >
                <PhotoMorph name={`linh-vuc-${program.slug}`}>
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-80 md:w-1/2 xl:w-full xl:flex-1">
                  <Image
                    src={image}
                    alt={program.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1280px) 430px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                </PhotoMorph>
                <div className="relative flex flex-col justify-center p-6 pt-12 sm:p-8 sm:pt-12 md:w-1/2 md:pt-8 xl:w-full xl:pt-12">
                  <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-brand-green text-white shadow-lg sm:left-8 md:static md:mb-5 xl:absolute xl:mb-0">
                    <Icon className="h-7 w-7" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange-light">
                    {number}
                    {tagline && ` • ${tagline}`}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold">{program.name}</h3>
                  <p className="mt-3 text-white/90">{program.summary}</p>
                  <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-green">
                    Tìm hiểu thêm <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        }

        return (
          <Reveal key={program.id} delay={i * 80}>
            <Link
              href={href}
              className="group flex h-full min-h-72 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-green/15"
            >
              <PhotoMorph name={`linh-vuc-${program.slug}`}>
              <div className="relative w-2/5 shrink-0 overflow-hidden">
                <Image
                  src={image}
                  alt={program.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(min-width: 1280px) 170px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              </PhotoMorph>
              <div className="flex min-w-0 flex-1 flex-col p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green transition-colors duration-300 group-hover:bg-brand-green group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-brown">
                  {number}
                  {tagline && ` • ${tagline}`}
                </p>
                <h3 className="mt-1 text-lg font-bold leading-snug text-brand-green">{program.name}</h3>
                <p className="mt-2 text-sm text-zinc-600">{program.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-green">
                  Xem chi tiết <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
