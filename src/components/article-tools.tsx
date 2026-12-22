"use client";

import { useEffect, useRef, useState } from "react";
import { FacebookIcon } from "@/components/icons";

// Vạch tiến độ đọc trên đầu trang và nút chia sẻ bài viết. Đặt ngay trong
// <article> để đo tiến độ theo đúng chiều dài bài.
export function ArticleTools() {
  const bar = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = root.current?.closest("article");
      if (!article || !bar.current) return;
      const { top, height } = article.getBoundingClientRect();
      const start = window.innerHeight * 0.5;
      const progress = Math.min(1, Math.max(0, (start - top) / height));
      bar.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function shareFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank", "noopener,noreferrer,width=640,height=640");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Sao chép đường dẫn bài viết:", window.location.href);
    }
  }

  const button =
    "inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-white px-4 py-2 text-sm font-semibold text-brand-green shadow-sm transition-colors hover:border-brand-green hover:bg-brand-mist";

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1" aria-hidden>
        <div ref={bar} className="h-full origin-left scale-x-0 bg-brand-orange" />
      </div>
      <div ref={root} className="sticky top-28 z-20 my-6 flex w-fit flex-wrap gap-2">
      <button type="button" onClick={shareFacebook} className={button}>
        <FacebookIcon className="h-4 w-4" /> Chia sẻ
      </button>
      <button type="button" onClick={copyLink} className={button}>
        <span aria-live="polite">{copied ? "Đã sao chép" : "Sao chép link"}</span>
      </button>
      </div>
    </>
  );
}
