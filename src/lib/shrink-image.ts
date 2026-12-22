const MAX_SIDE = 1600;

// Thu nhỏ ảnh ngay trên máy người đăng trước khi tải lên: ảnh chụp điện thoại
// thường nặng 3–8 MB, còn lại khoảng 100–300 KB. Lỗi thì dùng ảnh gốc.
export async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.8));
    if (!blob || blob.size >= file.size) return file;
    // Safari không xuất được WebP sẽ trả về PNG: đặt đuôi theo loại thật.
    const ext = blob.type === "image/webp" ? "webp" : "png";
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + "." + ext, { type: blob.type });
  } catch {
    return file;
  }
}
