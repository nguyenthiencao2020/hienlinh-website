import type { ReactNode } from "react";
import Image from "@/components/fade-image";
import { HeroWaves } from "@/components/hero-waves";
import { PhotoMorph } from "@/components/photo-morph";

const SIZES = {
  lg: { grid: "lg:min-h-[640px]", text: "py-12 lg:pb-48 lg:pt-10", image: "h-96 sm:h-[30rem]", wave: "h-24 sm:h-32 lg:h-48", curve: "rounded-bl-[7rem] lg:rounded-bl-[20rem]" },
  md: { grid: "lg:min-h-[500px]", text: "py-10 lg:pb-44 lg:pt-10", image: "h-80 sm:h-[26rem]", wave: "h-20 sm:h-28 lg:h-40", curve: "rounded-bl-[6rem] lg:rounded-bl-[15rem]" },
  sm: { grid: "lg:min-h-[400px]", text: "py-10 lg:pb-36 lg:pt-10", image: "h-72 sm:h-96", wave: "h-20 sm:h-28 lg:h-36", curve: "rounded-bl-[5rem] lg:rounded-bl-[12rem]" },
};

// Khung hero dùng chung mọi trang: chữ bên trái trên nền kem, ảnh lớn tràn sát
// mép phải với góc dưới bo cong. Trên điện thoại ảnh nằm dưới chữ.
export function SplitHero({
  imageSrc,
  imageAlt = "",
  imagePosition = "center",
  size = "sm",
  morphName,
  sunSweep = false,
  children,
}: {
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
  size?: keyof typeof SIZES;
  /** Trùng tên với ảnh trên thẻ để ảnh "bay" từ thẻ sang hero. */
  morphName?: string;
  /** Vệt nắng lướt qua ảnh một lần khi mở trang (Trang Chủ). */
  sunSweep?: boolean;
  children: ReactNode;
}) {
  const s = SIZES[size];
  return (
    <section className={`relative grid bg-gradient-to-b from-brand-sun from-55% to-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] ${s.grid}`}>
      {/* Lề trái thẳng hàng với logo trên thanh menu (max-w-7xl + px-6). */}
      <div
        className={`flex min-w-0 flex-col items-start justify-center px-6 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-10 ${s.text}`}
      >
        {children}
      </div>
      <PhotoMorph name={morphName}>
      <div className={`relative overflow-hidden bg-brand-green/10 ${s.image} lg:h-auto ${s.curve} ${morphName ? "" : "hero-open"}`}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="animate-kenburns object-cover"
          style={{ objectPosition: imagePosition }}
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
        {sunSweep && <div aria-hidden className="sun-sweep pointer-events-none absolute inset-0" />}
      </div>
      </PhotoMorph>
      <HeroWaves className={s.wave} />
    </section>
  );
}
