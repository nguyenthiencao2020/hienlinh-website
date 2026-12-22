"use client";

import { useState } from "react";
import { MEDIA_BUCKET, SITE_IMAGES_FOLDER } from "@/lib/media";
import SITE_IMAGES from "@/lib/site-images.json";
import { createClient } from "@/lib/supabase/client";

// Trang dùng một lần: chép ảnh trong public/images sang Supabase Storage. Xoá
// trang này và site-images.json sau khi đã bỏ ảnh khỏi mã nguồn.
async function findMissing() {
  const bucket = createClient().storage.from(MEDIA_BUCKET);
  const folders = [...new Set(SITE_IMAGES.map((f) => f.path.split("/").slice(0, -1).join("/")))];
  const sizes = new Map<string, number | undefined>();
  for (const folder of folders) {
    const { data, error } = await bucket.list([SITE_IMAGES_FOLDER, folder].filter(Boolean).join("/"), { limit: 1000 });
    if (error) throw new Error(error.message);
    for (const f of data) sizes.set([folder, f.name].filter(Boolean).join("/"), f.metadata?.size);
  }
  return SITE_IMAGES.filter((f) => sizes.get(f.path) !== f.size);
}

export default function MoveImagesPage() {
  const total = SITE_IMAGES.length;
  const [done, setDone] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    setBusy(true);
    setError("");
    try {
      const bucket = createClient().storage.from(MEDIA_BUCKET);
      const missing = await findMissing();
      let count = total - missing.length;
      setDone(count);
      for (const { path, size } of missing) {
        const res = await fetch(`/images/${path}`, { cache: "no-store" });
        const blob = await res.blob();
        if (!res.ok || blob.size !== size) throw new Error(`Không đọc được ảnh ${path}`);
        const { error: uploadError } = await bucket.upload(`${SITE_IMAGES_FOLDER}/${path}`, blob, {
          upsert: true,
          contentType: blob.type,
        });
        if (uploadError) throw new Error(`${path}: ${uploadError.message}`);
        setDone(++count);
      }
      // Đọc lại danh sách trong kho để chắc chắn mọi ảnh đã đủ dung lượng.
      setDone(total - (await findMissing()).length);
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  const finished = !busy && done === total;
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-zinc-900">Chuyển ảnh sang Supabase</h1>
      <p className="mt-3 text-zinc-600">
        Chép {total} ảnh có sẵn của website sang kho ảnh Supabase. Ảnh trên website không thay đổi trong lúc chép. Nếu
        bị ngắt giữa chừng, bấm lại để chép tiếp phần còn thiếu.
      </p>
      <button
        type="button"
        onClick={run}
        disabled={busy}
        className="mt-6 rounded-full bg-brand-orange px-6 py-3 text-sm font-medium text-white hover:bg-brand-orange-dark disabled:opacity-60"
      >
        {busy ? "Đang chuyển, đừng đóng trang..." : "Chuyển ảnh"}
      </button>
      <div role="status" className="mt-6">
        {done !== null && (
          <>
            <progress value={done} max={total} className="h-3 w-full accent-brand-green" />
            <p className="mt-2 font-semibold text-brand-green">
              {finished ? `Hoàn tất: đã chuyển đủ ${done}/${total} ảnh.` : `Đã chuyển ${done}/${total} ảnh`}
            </p>
          </>
        )}
      </div>
      {error && <p className="mt-3 text-red-600">Bị lỗi: {error}. Bấm Chuyển ảnh để thử lại.</p>}
    </div>
  );
}
