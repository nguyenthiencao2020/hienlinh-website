"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";

const HEART =
  "M12 21s-7.5-4.6-9.7-9.2C.7 8.3 2.7 4.5 6.4 4.5c2.3 0 4 1.2 5.6 3.3 1.6-2.1 3.3-3.3 5.6-3.3 3.7 0 5.7 3.8 4.1 7.3C19.5 16.4 12 21 12 21z";

// Tỉ lệ ô đã điền của biểu mẫu (0 → 1), bỏ qua ô chọn sẵn như radio.
export function useFormProgress() {
  const [progress, setProgress] = useState(0);
  function onInput(e: FormEvent<HTMLFormElement>) {
    const fields = Array.from(e.currentTarget.elements).filter(
      (el): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
        el.matches("input:not([type=radio]), select, textarea"),
    );
    setProgress(fields.filter((f) => f.value.trim() && f.validity.valid).length / (fields.length || 1));
  }
  return { progress, onInput };
}

// Trái tim đầy dần cạnh nút gửi. Chỉ để trang trí nên ẩn với trình đọc màn hình.
export function FormHeart({ progress }: { progress: number }) {
  const clip = useId();
  const full = progress === 1;
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`h-11 w-11 shrink-0 overflow-visible ${full ? "heart-beat" : ""}`}>
      <clipPath id={clip}>
        <path d={HEART} />
      </clipPath>
      <path d={HEART} className="fill-brand-orange/15" />
      <g clipPath={`url(#${clip})`}>
        <rect
          width="24"
          height="24"
          className="fill-brand-orange transition-transform duration-700 ease-out"
          style={{ transform: `translateY(${(1 - progress) * 17 + (progress ? 3.5 : 7)}px)` }}
        />
      </g>
    </svg>
  );
}

export function HeartThanks({ children }: { children: string }) {
  return (
    <div role="status" className="flex flex-col items-center py-6 text-center">
      <svg aria-hidden viewBox="0 0 24 24" className="heart-glow h-24 w-24 overflow-visible">
        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={i}
            x1="12"
            y1="-1"
            x2="12"
            y2="-4"
            transform={`rotate(${i * 45} 12 12)`}
            className="stroke-brand-orange-light"
            strokeWidth="1"
            strokeLinecap="round"
          />
        ))}
        <path d={HEART} className="fill-brand-orange" />
      </svg>
      <p className="mt-6 max-w-md text-lg font-semibold text-brand-green">{children}</p>
      <Link
        href="/thiep"
        className="mt-5 rounded-full border border-brand-green/30 px-5 py-2.5 text-sm font-semibold text-brand-green transition-colors hover:bg-brand-green/5"
      >
        Tạo thiệp rủ bạn bè cùng tham gia
      </Link>
    </div>
  );
}
