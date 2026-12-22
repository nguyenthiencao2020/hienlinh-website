import type { ReactNode } from "react";
import Image from "@/components/fade-image";
import { LightTouch } from "@/components/light-touch";
import { PhotoMorph } from "@/components/photo-morph";

const SIZES = {
  lg: { grid: "lg:min-h-[640px]", text: "py-12 lg:py-16", image: "h-80 sm:h-[26rem]", curve: "rounded-bl-[7rem] lg:rounded-bl-[20rem]" },
  md: { grid: "lg:min-h-[500px]", text: "py-10 lg:py-14", image: "h-72 sm:h-96", curve: "rounded-bl-[6rem] lg:rounded-bl-[15rem]" },
  sm: { grid: "lg:min-h-[400px]", text: "py-10 lg:pb-16 lg:pt-12", image: "h-60 sm:h-80", curve: "rounded-bl-[5rem] lg:rounded-bl-[12rem]" },
};

// Khung hero dùng chung mọi trang: chữ bên trái trên nền kem, ảnh lớn tràn sát
// mép phải với góc dưới bo cong. Trên điện thoại ảnh nằm dưới chữ.
export function SplitHero({
  imageSrc,
  imageAlt = "",
  imagePosition = "center",
  size = "sm",
  morphName,
  lightTouch = false,
  children,
}: {
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
  size?: keyof typeof SIZES;
  /** Trùng tên với ảnh trên thẻ để ảnh "bay" từ thẻ sang hero. */
  morphName?: string;
  /** Bật hiệu ứng "Chạm để thắp sáng" (Trang Chủ). */
  lightTouch?: boolean;
  children: ReactNode;
}) {
  const s = SIZES[size];
  return (
    <section className={`grid bg-gradient-to-b from-brand-cream from-50% to-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] ${s.grid}`}>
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
          className={`object-cover ${lightTouch ? "" : "animate-kenburns"}`}
          style={{ objectPosition: imagePosition }}
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
        {lightTouch && <LightTouch src={imageSrc} position={imagePosition} />}
      </div>
      </PhotoMorph>
    </section>
  );
}
