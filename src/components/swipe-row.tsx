"use client";

import { useRef, useState, type ReactNode } from "react";

// Hàng thẻ vuốt ngang trên màn hình nhỏ, có chấm và mũi tên. Từ 1280px mọi thẻ
// nằm vừa một hàng nên chấm và mũi tên tự ẩn.
export function SwipeRow({ items, label }: { items: { key: string; name: string; card: ReactNode }[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const el = track.current;
    const li = el?.children[i] as HTMLElement | undefined;
    if (!el || !li) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: li.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: smooth ? "smooth" : "auto" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setActive(max > 0 ? Math.round((el.scrollLeft / max) * (items.length - 1)) : 0);
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-green shadow-sm ring-1 ring-black/5 transition-colors enabled:hover:bg-brand-green enabled:hover:text-white disabled:opacity-40";

  return (
    <div role="group" aria-label={label}>
      <ul
        ref={track}
        onScroll={onScroll}
        className="relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] xl:mx-0 xl:grid xl:grid-cols-5 xl:gap-5 xl:overflow-visible xl:px-0 xl:pb-0"
      >
        {items.map((item) => (
          <li key={item.key} className="w-[76%] shrink-0 snap-start sm:w-[42%] lg:w-[29%] xl:w-auto">
            {item.card}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-4 xl:hidden">
        <button type="button" aria-label="Thẻ trước" disabled={active === 0} onClick={() => go(active - 1)} className={arrow}>
          ←
        </button>
        <div className="flex">
          {items.map((item, i) => (
            <button
              key={item.key}
              type="button"
              aria-label={`Xem ${item.name}`}
              aria-current={i === active || undefined}
              onClick={() => go(i)}
              className="flex h-8 items-center px-1"
            >
              <span className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-brand-green" : "w-2 bg-brand-green/25"}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Thẻ sau" disabled={active === items.length - 1} onClick={() => go(active + 1)} className={arrow}>
          →
        </button>
      </div>
    </div>
  );
}
