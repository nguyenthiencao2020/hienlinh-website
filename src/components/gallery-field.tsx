"use client";

import Image from "next/image";
import { useState } from "react";
import { uploadImage } from "@/lib/media";
import type { GalleryPhoto } from "@/lib/types";

const BTN = "rounded-lg border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50 disabled:opacity-40";

export function GalleryField({ defaultValue }: { defaultValue: GalleryPhoto[] }) {
  const [photos, setPhotos] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function addFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const files = [...(input.files ?? [])];
    setUploading(true);
    setError("");
    for (const file of files) {
      try {
        const src = await uploadImage(file, "gallery");
        setPhotos((list) => [...list, { src, thumb: src, alt: "" }]);
      } catch (err) {
        setError(`Không tải được ${file.name}: ${(err as Error).message}`);
      }
    }
    setUploading(false);
    input.value = "";
  }

  function move(i: number, step: number) {
    setPhotos((list) => {
      const next = [...list];
      [next[i], next[i + step]] = [next[i + step], next[i]];
      return next;
    });
  }

  return (
    <div>
      <p className="block text-sm font-medium text-zinc-700">Album ảnh</p>
      <p className="mt-1 text-sm text-zinc-500">
        Ảnh đầu tiên hiện lớn nhất. Ảnh bị xoá sẽ mất hẳn khỏi kho ảnh sau khi bấm Lưu.
      </p>
      <input type="hidden" name="gallery" value={JSON.stringify(photos)} />
      <ul className="mt-3 space-y-3">
        {photos.map((p, i) => (
          <li key={p.src} className="flex flex-wrap items-center gap-3 rounded-lg border border-zinc-200 p-2">
            <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md bg-zinc-100">
              <Image src={p.thumb} alt="" fill className="object-cover" sizes="96px" />
            </span>
            <input
              type="text"
              value={p.alt}
              aria-label={`Chú thích ảnh ${i + 1}`}
              placeholder="Chú thích, ví dụ: Các bé vui chơi ngoài sân"
              onChange={(e) => setPhotos((list) => list.map((x) => (x.src === p.src ? { ...x, alt: e.target.value } : x)))}
              className="min-w-48 flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            />
            <span className="flex gap-1.5">
              <button type="button" className={BTN} aria-label={`Đưa ảnh ${i + 1} lên trước`} disabled={i === 0} onClick={() => move(i, -1)}>
                ↑
              </button>
              <button type="button" className={BTN} aria-label={`Đưa ảnh ${i + 1} ra sau`} disabled={i === photos.length - 1} onClick={() => move(i, 1)}>
                ↓
              </button>
              <button
                type="button"
                className="rounded-lg px-3 py-1.5 text-sm text-red-600 hover:bg-red-100"
                aria-label={`Xoá ảnh ${i + 1}`}
                onClick={() => setPhotos((list) => list.filter((x) => x.src !== p.src))}
              >
                Xoá
              </button>
            </span>
          </li>
        ))}
      </ul>
      <label className={`${BTN} mt-3 inline-block cursor-pointer`}>
        {uploading ? "Đang tải..." : "+ Thêm ảnh"}
        <input type="file" accept="image/*" multiple onChange={addFiles} disabled={uploading} className="hidden" />
      </label>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
