import Image from "@/components/fade-image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { LeafIcon } from "@/components/icons";
import { PROGRAM_FALLBACK_IMAGES, PROGRAM_ICONS, PROGRAM_TAGLINES } from "@/lib/program-images";
import type { Program } from "@/lib/types";

// Dải khung ảnh dẫn sang từng lĩnh vực — dùng chung cho trang lĩnh vực và Về
// Chúng Tôi. Màn hình lớn: rê chuột vào khung nào khung đó mở rộng (khung đầu
// mở sẵn). Màn hình nhỏ: vuốt ngang. Phần co giãn nằm ở `.program-panel`
// trong globals.css.
export function ProgramLinks({ programs }: { programs: Program[] }) {
  return (
    <Reveal className="mt-8 text-left">
      <ul className="program-panels -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-3 lg:mx-0 lg:h-[27rem] lg:overflow-visible lg:px-0 lg:pb-0">
        {programs.map((p) => {
          const Icon = PROGRAM_ICONS[p.slug] ?? LeafIcon;
          const image = p.cover_image_url || PROGRAM_FALLBACK_IMAGES[p.slug] || "/images/hero-page.webp";
          const tagline = PROGRAM_TAGLINES[p.slug];
          return (
            <li key={p.id} className="program-panel h-96 w-[78%] shrink-0 snap-start sm:w-[44%] lg:h-full lg:w-auto lg:min-w-0 lg:shrink">
              <Link
                href={`/hoat-dong/${p.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-brand-green-dark p-5 text-white shadow-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 80vw"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-green-dark via-brand-green-dark/60 to-brand-green-dark/10" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-green shadow-lg transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="relative block">
                  <span className="block text-balance text-xl font-bold leading-snug">{p.name}</span>
                  <span className="program-panel-detail">
                    <span className="block min-h-0 overflow-hidden">
                      <span className="block lg:w-72">
                        {tagline && <span className="mt-1 block text-sm font-semibold text-brand-orange-light">{tagline}</span>}
                        {p.summary && <span className="mt-2 line-clamp-3 text-sm text-white/90">{p.summary}</span>}
                        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-green">
                          Khám phá <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
