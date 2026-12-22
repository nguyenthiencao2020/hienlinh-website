"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Phần đã nằm trong màn hình thì để hiện nguyên, không ẩn rồi hiện lại.
    if (typeof IntersectionObserver === "undefined" || el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add("is-waiting");
    const reveal = () => el.classList.replace("is-waiting", "is-visible");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 10% 0px" },
    );
    observer.observe(el);

    // Safety net: never leave content permanently invisible — e.g. for
    // crawlers/tools that render the page without scrolling.
    const fallback = window.setTimeout(reveal, 2000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
