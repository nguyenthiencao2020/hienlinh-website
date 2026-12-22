import Image from "@/components/fade-image";
import Link from "next/link";
import { LeafIcon } from "@/components/icons";
import { PhotoMorph } from "@/components/photo-morph";
import { PROGRAM_FALLBACK_IMAGES, PROGRAM_ICONS, PROGRAM_TAGLINES } from "@/lib/program-images";
import type { Program } from "@/lib/types";

// Các lĩnh vực dạng thẻ lớn xếp chồng: khi cuộn, thẻ sau trượt lên phủ thẻ
// trước (position: sticky). Màn hình thấp thì hiển thị danh sách thường.
export function ProgramStack({ programs }: { programs: Program[] }) {
  return (
    <ol className="mt-10 space-y-6">
      {programs.map((p, i) => {
        const Icon = PROGRAM_ICONS[p.slug] ?? LeafIcon;
        const image = p.cover_image_url || PROGRAM_FALLBACK_IMAGES[p.slug] || "/images/hero-page.webp";
        const tagline = PROGRAM_TAGLINES[p.slug];
        return (
          <li key={p.id} className="stack-card" style={{ "--i": i } as React.CSSProperties}>
            <Link
              href={`/hoat-dong/${p.slug}`}
              className="group grid overflow-hidden rounded-[2rem] bg-white shadow-[0_-8px_30px_rgb(0_51_31/0.10)] ring-1 ring-black/5 outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-orange md:min-h-[26rem] md:grid-cols-[1.1fr_1fr]"
            >
              <span className="order-2 flex flex-col items-start justify-center p-6 sm:p-10 md:order-1 lg:p-14">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                {tagline && <span className="mt-5 text-sm font-semibold text-brand-brown">{tagline}</span>}
                <span className="mt-1 text-balance text-2xl font-bold leading-tight text-brand-green-dark sm:text-4xl">{p.name}</span>
                {p.summary && <span className="mt-3 line-clamp-4 max-w-xl text-zinc-600">{p.summary}</span>}
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-orange-dark">
                  Tìm hiểu thêm <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </span>
              <PhotoMorph name={`linh-vuc-${p.slug}`}>
                <span className="relative order-1 block h-48 overflow-hidden sm:h-64 md:order-2 md:h-auto">
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 600px, 100vw"
                  />
                </span>
              </PhotoMorph>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
