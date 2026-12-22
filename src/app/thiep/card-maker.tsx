"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { INPUT_CLASS } from "@/lib/form-styles";
import { SITE } from "@/lib/site-config";

// Lời nhắn soạn sẵn: khách chỉ chọn, không tự gõ, để thiệp mang logo Hiển Linh
// luôn có nội dung phù hợp.
const MESSAGES = [
  "Một chạm nhỏ, một trái tim được sưởi ấm.",
  "Cảm ơn bạn đã là ánh sáng của ai đó hôm nay.",
  "Lắng nghe là món quà ai cũng có thể trao.",
  "Mong bạn luôn được yêu thương và nâng đỡ.",
  "Cùng nhau, ta thắp sáng những ước mơ.",
];

const PHOTOS = [
  { src: "/images/hero-home.webp", label: "Đồng hành", focus: 0.55 },
  { src: "/images/about-story.webp", label: "Sum họp", focus: 0.35 },
  { src: "/images/hero-tham-gia.webp", label: "Bữa cơm chung", focus: 0.6 },
];

const W = 1080;
const H = 1350;
const PHOTO_H = 800;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function drawCard(canvas: HTMLCanvasElement, photo: (typeof PHOTOS)[number], message: string, name: string, isStale: () => boolean) {
  // Chỉ lấy phông đầu tiên: phông dự phòng trong danh sách có thể không có trên máy.
  const family = getComputedStyle(document.body).fontFamily.split(",")[0];
  const heading = getComputedStyle(document.documentElement).getPropertyValue("--font-bitter").split(",")[0] || family;
  const sample = message + name + SITE.website + "Nơi Ánh Sáng Chạm Trái Tim";
  const [img, logo] = await Promise.all([
    loadImage(photo.src),
    loadImage("/brand/logo.webp"),
    document.fonts.load(`700 60px ${heading}`, sample),
    document.fonts.load(`500 34px ${family}`, sample),
  ]);
  const ctx = canvas.getContext("2d");
  if (!ctx || isStale()) return;

  ctx.fillStyle = "#fdf8f0";
  ctx.fillRect(0, 0, W, H);

  // Ảnh phủ kín khung trên, góc dưới bên trái bo cong như hero website.
  const scale = Math.max(W / img.width, PHOTO_H / img.height);
  const [w, h] = [img.width * scale, img.height * scale];
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, W, PHOTO_H, [0, 0, 0, 260]);
  ctx.clip();
  ctx.drawImage(img, (W - w) / 2, (PHOTO_H - h) * photo.focus, w, h);
  ctx.restore();

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#00331f";
  ctx.font = `700 60px ${heading}`;
  let line = "";
  let y = 910;
  for (const word of message.split(" ")) {
    if (line && ctx.measureText(`${line} ${word}`).width > W - 160) {
      ctx.fillText(line, 80, y);
      line = word;
      y += 78;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  ctx.fillText(line, 80, y);

  if (name) {
    ctx.fillStyle = "#5c3013";
    ctx.font = `500 38px ${family}`;
    ctx.fillText(`Thân gửi từ ${name}`, 80, y + 80, W - 160);
  }

  ctx.drawImage(logo, 80, 1195, (logo.width / logo.height) * 95, 95);
  ctx.textAlign = "right";
  ctx.fillStyle = "#00663e";
  ctx.font = `700 34px ${family}`;
  ctx.fillText("Nơi Ánh Sáng Chạm Trái Tim", W - 80, 1238);
  ctx.fillStyle = "#5c3013";
  ctx.font = `500 30px ${family}`;
  ctx.fillText(SITE.website, W - 80, 1284);
  ctx.textAlign = "left";
}

export function CardMaker() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [message, setMessage] = useState(MESSAGES[0]);
  const [photo, setPhoto] = useState(PHOTOS[0]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stale = false;
    if (canvas.current) {
      drawCard(canvas.current, photo, message, name.trim(), () => stale).then(
        () => !stale && setReady(true),
        () => !stale && setNote("Không tải được ảnh thiệp. Bạn tải lại trang giúp nhé."),
      );
    }
    return () => {
      stale = true;
    };
  }, [message, photo, name]);

  function toFile() {
    return new Promise<File | null>((resolve) =>
      canvas.current?.toBlob(
        (blob) => resolve(blob && new File([blob], "thiep-hien-linh.jpg", { type: "image/jpeg" })),
        "image/jpeg",
        0.9,
      ),
    );
  }

  function save(file: File) {
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function download() {
    const file = await toFile();
    if (!file) return;
    save(file);
    setNote("Đã tải thiệp về máy.");
  }

  async function share() {
    const file = await toFile();
    if (!file) return;
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch {
        // Người dùng đóng bảng chia sẻ: không cần làm gì.
      }
      return;
    }
    save(file);
    setNote("Máy này không chia sẻ trực tiếp được nên thiệp đã được tải về. Bạn đăng ảnh lên Facebook hoặc Zalo nhé.");
  }

  const choice = "cursor-pointer rounded-2xl bg-white ring-1 ring-black/10 transition has-checked:ring-2 has-checked:ring-brand-orange has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-green";

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_26rem] lg:items-start lg:gap-16">
      <div className="space-y-8">
        <fieldset>
          <legend className="font-semibold text-brand-green-dark">Lời nhắn</legend>
          <div className="mt-3 space-y-2.5">
            {MESSAGES.map((m) => (
              <label key={m} className={`flex items-center gap-3 px-4 py-3 text-zinc-700 ${choice}`}>
                <input type="radio" name="message" checked={m === message} onChange={() => setMessage(m)} className="accent-brand-orange" />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-semibold text-brand-green-dark">Ảnh</legend>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {PHOTOS.map((p) => (
              <label key={p.src} className={`overflow-hidden text-center text-sm text-zinc-700 ${choice}`}>
                <input type="radio" name="photo" checked={p === photo} onChange={() => setPhoto(p)} className="sr-only" />
                <span className="relative block aspect-[4/3]">
                  <Image src={p.src} alt="" fill className="object-cover" sizes="200px" />
                </span>
                <span className="block px-1 py-2">{p.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block font-semibold text-brand-green-dark">
          Tên của bạn
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            autoComplete="name"
            placeholder="Có thể để trống"
            className={`mt-3 font-normal ${INPUT_CLASS} bg-white`}
          />
        </label>
      </div>

      <div className="lg:sticky lg:top-28">
        <canvas
          ref={canvas}
          width={W}
          height={H}
          role="img"
          aria-label={`Thiệp: ${message}${name.trim() ? ` Thân gửi từ ${name.trim()}` : ""}`}
          className="mx-auto w-full max-w-md rounded-3xl bg-brand-cream shadow-xl shadow-brand-green-dark/15 ring-1 ring-black/5"
        />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={share}
            disabled={!ready}
            className="disabled:opacity-50 rounded-full bg-brand-orange px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark"
          >
            Chia sẻ thiệp
          </button>
          <button
            type="button"
            onClick={download}
            disabled={!ready}
            className="disabled:opacity-50 rounded-full border border-brand-green/30 bg-white px-7 py-3 text-sm font-semibold text-brand-green transition-colors hover:border-brand-green"
          >
            Tải về máy
          </button>
        </div>
        <p role="status" className="mt-4 min-h-6 text-center text-sm text-zinc-600">
          {note}
        </p>
      </div>
    </div>
  );
}
