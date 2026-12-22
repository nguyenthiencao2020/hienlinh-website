import { createClient } from "@/lib/supabase/client";
import { shrinkImage } from "@/lib/shrink-image";

export const MEDIA_BUCKET = "media";

// Ảnh có sẵn của website nằm ở media/site/... trên Supabase Storage, hiện ra tại
// địa chỉ /images/... (xem rewrites trong next.config.ts).
export const SITE_IMAGES_FOLDER = "site";

/** Thu nhỏ rồi tải ảnh lên Supabase Storage, trả về địa chỉ công khai. */
export async function uploadImage(picked: File, folder: string): Promise<string> {
  const file = await shrinkImage(picked);
  // Không dùng tên gốc: Supabase từ chối tên tệp có dấu tiếng Việt.
  const ext = file.name.match(/\.([a-z0-9]+)$/i)?.[1].toLowerCase() ?? "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const bucket = createClient().storage.from(MEDIA_BUCKET);
  const { error } = await bucket.upload(path, file);
  if (error) throw new Error(error.message);
  return bucket.getPublicUrl(path).data.publicUrl;
}
