"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";

// "Chạm để thắp sáng": ảnh hero ban đầu tối, rê chuột/chạm vào đâu ánh sáng lan
// ra ở đó. Phần tự sáng sau vài giây viết bằng CSS (.light-touch trong
// globals.css) nên ảnh vẫn sáng lên kể cả khi JavaScript chưa tải.
export function LightTouch({ src, position }: { src: string; position: string }) {
  const [lit, setLit] = useState(false);

  function follow(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
    if (e.pointerType === "mouse") e.currentTarget.style.setProperty("--r", "18rem");
  }

  return (
    <div
      aria-hidden
      data-lit={lit}
      onPointerMove={follow}
      onPointerDown={(e) => {
        follow(e);
        setLit(true);
      }}
      className="light-touch absolute inset-0"
    >
      <div className="light-touch-dark absolute inset-0" style={{ backgroundImage: `url(${src})`, backgroundPosition: position } as CSSProperties} />
      <div className="light-touch-glow absolute inset-0" />
      <span className="light-touch-hint absolute inset-x-0 bottom-8 mx-auto w-fit rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-green shadow-lg">
        Chạm để thắp sáng
      </span>
    </div>
  );
}
