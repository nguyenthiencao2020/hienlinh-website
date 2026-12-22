"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Photo = { src: string; thumb: string; alt: string };

const NAV =
  "absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-brand-green shadow-lg transition hover:bg-brand-orange hover:text-white disabled:opacity-30 sm:flex";

// Album ảnh: bấm ảnh để xem toàn màn hình, vuốt ngang hoặc dùng phím mũi tên.
// Dùng <dialog> nên phím Esc và giữ tiêu điểm do trình duyệt lo.
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  // Chỉ tải ảnh lớn khi album đã được mở.
  const [opened, setOpened] = useState(false);

  function goTo(i: number, behavior: ScrollBehavior = "smooth") {
    const el = track.current;
    if (!el || i < 0 || i >= photos.length) return;
    el.scrollTo({ left: i * el.clientWidth, behavior });
  }

  function open(i: number) {
    setOpened(true);
    setIndex(i);
    dialog.current?.showModal();
    goTo(i, "instant");
  }

  return (
    <>
      <ul className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : i === 3 && photos.length === 4 ? "sm:col-span-3" : ""}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Xem ảnh lớn: ${p.alt}`}
              className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-brand-mint outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              <Image
                src={i === 0 ? p.src : p.thumb}
                alt={p.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 480px, 100vw"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Album ảnh"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(index + 1);
          if (e.key === "ArrowLeft") goTo(index - 1);
        }}
        className="photo-dialog m-0 h-dvh max-h-none w-screen max-w-none bg-brand-cream p-0"
      >
        <ul
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
        >
          {photos.map((p, i) => (
            <li key={p.src} className="flex h-full w-full shrink-0 snap-center flex-col items-center justify-center gap-4 px-4 py-20 sm:px-24">
              {opened && (
                // eslint-disable-next-line @next/next/no-img-element -- cần giữ đúng tỉ lệ gốc của từng ảnh
                <img src={p.src} alt={p.alt} className="min-h-0 max-w-full rounded-2xl object-contain shadow-xl" />
              )}
              <p className="shrink-0 text-center text-sm text-zinc-700">
                {p.alt} <span className="text-zinc-500">({i + 1}/{photos.length})</span>
              </p>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute right-4 top-4 rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-green-dark"
        >
          Đóng
        </button>
        <button type="button" aria-label="Ảnh trước" disabled={index === 0} onClick={() => goTo(index - 1)} className={`${NAV} left-5`}>
          ←
        </button>
        <button type="button" aria-label="Ảnh sau" disabled={index === photos.length - 1} onClick={() => goTo(index + 1)} className={`${NAV} right-5`}>
          →
        </button>
      </dialog>
    </>
  );
}
