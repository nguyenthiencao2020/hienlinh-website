import type { NextConfig } from "next";

let supabaseHostname: string | undefined;
try {
  supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
    ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
    : undefined;
} catch {
  supabaseHostname = undefined;
}

const nextConfig: NextConfig = {
  // Ảnh có sẵn của website ít thay đổi: cho trình duyệt giữ lại 1 ngày thay vì hỏi
  // máy chủ mỗi lần chuyển trang. Muốn đổi ảnh ngay thì đặt tên tệp mới.
  headers: async () => [
    {
      source: "/images/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    },
  ],
  // "/co-so" không có trang riêng: đưa về danh sách cơ sở.
  redirects: async () => [{ source: "/co-so", destination: "/hoat-dong#co-so", permanent: false }],
  // Ảnh /images/... nằm trên Supabase Storage (media/site/...), không lưu trong
  // mã nguồn. Đổi ảnh: tải tệp cùng tên lên thư mục đó.
  rewrites: async () =>
    supabaseHostname
      ? [
          {
            source: "/images/:path*",
            destination: `${new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!).origin}/storage/v1/object/public/media/site/:path*`,
          },
        ]
      : [],
  images: {
    remotePatterns: supabaseHostname
      ? [{ protocol: "https", hostname: supabaseHostname }]
      : [],
    // Next's built-in re-encoder mis-handles orientation on some source
    // photos when serving WebP to the browser (JPEG fallback is fine,
    // WebP isn't) — images here are already resized/compressed upstream,
    // so skip the runtime transform entirely rather than risk it.
    unoptimized: true,
  },
};

export default nextConfig;
