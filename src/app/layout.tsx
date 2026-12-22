import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Bitter, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { BackToTop } from "@/components/back-to-top";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// Tiêu đề: Bitter (chân vuông, như báo in). Nội dung: Source Sans 3.
const bitter = Bitter({ subsets: ["vietnamese", "latin"], variable: "--font-bitter" });
const sourceSans = Source_Sans_3({ subsets: ["vietnamese", "latin"], variable: "--font-source-sans" });

export const metadata: Metadata = {
  title: {
    default: "DNXH Hiển Linh — Nơi ánh sáng chạm trái tim",
    template: "%s | DNXH Hiển Linh",
  },
  description:
    "Doanh Nghiệp Xã Hội Hiển Linh đồng hành cùng người yếu thế qua Giáo dục, Y tế, Lưu trú, Tâm lý và các hoạt động thiện nguyện.",
  openGraph: {
    siteName: "DNXH Hiển Linh",
    locale: "vi_VN",
    type: "website",
    images: ["/images/chia-se.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`h-full antialiased ${bitter.variable} ${sourceSans.variable}`}>
      <body className="min-h-full flex flex-col bg-background text-zinc-900">
        <SiteHeader />
        <main className="page-fade flex-1">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
