import Image from "next/image";
import Link from "next/link";
import { LeafIcon } from "@/components/icons";
import { PhotoMorph } from "@/components/photo-morph";
import { SwipeRow } from "@/components/swipe-row";
import { PROGRAM_FALLBACK_IMAGES, PROGRAM_ICONS, PROGRAM_TAGLINES } from "@/lib/program-images";
import type { Program } from "@/lib/types";

// Các lĩnh vực trên một hàng: ảnh phía trên, biểu tượng tròn nằm giữa mép ảnh,
// nội dung và nút phía dưới. Mọi thẻ cao bằng nhau, nút thẳng hàng.
export function ProgramRow({ programs }: { programs: Program[] }) {
  return (
    <SwipeRow
      label="Các lĩnh vực hoạt động"
      items={programs.map((p, i) => {
        const Icon = PROGRAM_ICONS[p.slug] ?? LeafIcon;
        const tagline = PROGRAM_TAGLINES[p.slug];
        return {
          key: p.id,
          name: p.name,
          card: (
            <Link
              href={`/hoat-dong/${p.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md shadow-brand-green-dark/5 ring-1 ring-black/5 outline-offset-4 transition-shadow duration-300 hover:shadow-lg hover:shadow-brand-green/15 focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              <span className="relative block">
                <PhotoMorph name={`linh-vuc-${p.slug}`}>
                  <span className="relative block aspect-square overflow-hidden">
                    <Image
                      src={p.cover_image_url || PROGRAM_FALLBACK_IMAGES[p.slug] || "/images/hero-page.webp"}
                      alt=""
                      fill
                      className="photo-zoom object-cover"
                      sizes="(min-width: 1280px) 240px, (min-width: 1024px) 29vw, (min-width: 640px) 42vw, 76vw"
                    />
                  </span>
                </PhotoMorph>
                <span className="absolute -bottom-6 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-white ring-4 ring-white transition-colors duration-300 group-hover:bg-brand-orange">
                  <Icon className="h-5 w-5" />
                </span>
              </span>
              <span className="flex flex-1 flex-col items-start p-5">
                <span className="mt-2 flex items-center gap-2">
                  <span className="text-sm font-semibold text-brand-brown">{String(i + 1).padStart(2, "0")}</span>
                  {tagline && (
                    <span className="rounded-full bg-brand-mint/60 px-3 py-1 text-xs font-semibold text-brand-green">{tagline}</span>
                  )}
                </span>
                <span className="mt-3 font-heading text-balance text-xl font-bold leading-snug text-brand-green-dark">{p.name}</span>
                {p.summary && <span className="mt-2 text-sm leading-relaxed text-zinc-600">{p.summary}</span>}
                <span className="mt-auto pt-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 group-hover:bg-brand-green-dark">
                    Xem chi tiết <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </span>
            </Link>
          ),
        };
      })}
    />
  );
}
