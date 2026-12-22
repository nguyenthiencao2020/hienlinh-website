import { ViewTransition, type ReactNode } from "react";
import { NewsCard, NewsFeatureCard, NewsRowCard } from "@/components/news-card";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { createPublicClient } from "@/lib/supabase/public";
import type { NewsPost } from "@/lib/types";

export const metadata = { title: "Tin Tức & Sự Kiện" };

export const revalidate = 60;

const PAGE_SIZE = 6;

const TABS = [
  { value: "", label: "Tin Tức Mới Nhất" },
  { value: "noi-bat", label: "Hoạt Động Nổi Bật" },
  { value: "thanh-cong", label: "Câu Chuyện Thành Công" },
];

// Mỗi thẻ có tên riêng theo bài viết: khi đổi mục hoặc sang trang, bài còn lại
// trượt về vị trí mới, bài mới hiện dần.
function Slot({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`the-tin-${slug}`} share="card-move" update="card-move" enter="card-in" exit="card-out" default="none">
      <div className="h-full">{children}</div>
    </ViewTransition>
  );
}

export default async function NewsListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; loai?: string }>;
}) {
  const { page: pageParam, loai } = await searchParams;
  const page = Math.max(1, Number(pageParam ?? "1") || 1);
  const activeTab = TABS.some((t) => t.value === loai) ? (loai ?? "") : "";
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = createPublicClient();
  let query = supabase
    .from("news")
    .select("*", { count: "exact" })
    .eq("published", true)
    .order("published_at", { ascending: false })
    .range(from, to);

  if (activeTab === "noi-bat") {
    query = query.eq("is_featured", true);
  } else if (activeTab === "thanh-cong") {
    query = query.eq("is_success_story", true);
  }

  const { data: news, count } = await query.returns<NewsPost[]>();
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));
  // Trang đầu của mục "Tin Tức Mới Nhất": bài mới nhất hiển thị lớn bên trái,
  // 2 bài kế tiếp xếp dọc bên phải, phần còn lại xếp lưới 3 cột bên dưới.
  const posts = news ?? [];
  const showFeature = page === 1 && !activeTab && posts.length >= 3;
  const feature = showFeature ? posts[0] : null;
  const side = showFeature ? posts.slice(1, 3) : [];
  const rest = showFeature ? posts.slice(3) : posts;

  const pageHref = (p: number) => {
    const q = new URLSearchParams();
    if (activeTab) q.set("loai", activeTab);
    if (p > 1) q.set("page", String(p));
    const qs = q.toString();
    return qs ? `/tin-tuc?${qs}` : "/tin-tuc";
  };

  // Số trang vượt quá số bài (đường dẫn cũ, bài đã xoá): về trang đầu của mục.
  if (page > 1 && !posts.length) redirect(pageHref(1));

  return (
    <div>
      <PageHero title="Tin Tức & Sự Kiện" crumbs={[{ label: "Tin Tức" }]} imageSrc="/images/hero-tin-tuc.webp" />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <Link
                key={tab.value}
                scroll={false}
                aria-current={activeTab === tab.value ? "page" : undefined}
                href={tab.value ? `/tin-tuc?loai=${tab.value}` : "/tin-tuc"}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.value
                    ? "bg-brand-orange text-white shadow-sm"
                    : "border border-zinc-200 text-zinc-600 hover:scale-105 hover:border-brand-orange/50"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          {feature && (
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <Slot slug={feature.slug}>
                <NewsFeatureCard post={feature} />
              </Slot>
              <div className="grid gap-6">
                {side.map((post) => (
                  <Slot key={post.id} slug={post.slug}>
                    <NewsRowCard post={post} />
                  </Slot>
                ))}
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${feature ? "mt-6" : "mt-8"}`}>
              {rest.map((post) => (
                <Slot key={post.id} slug={post.slug}>
                  <NewsCard post={post} />
                </Slot>
              ))}
            </div>
          )}
          {!posts.length && (
            <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-6 py-12 text-center text-zinc-500">
              {activeTab ? "Chưa có bài viết nào trong mục này." : "Chưa có bài viết nào được đăng."}
              {activeTab && (
                <Link href="/tin-tuc" className="mt-2 block text-sm font-semibold text-brand-green hover:underline">
                  Xem tất cả tin tức →
                </Link>
              )}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Phân trang" className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm">
              {page > 1 && (
                <Link href={pageHref(page - 1)} className="rounded-full border border-zinc-200 px-4 py-1.5 text-zinc-600 transition-colors hover:border-brand-orange/50">
                  ← Trước
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={pageHref(p)}
                  aria-current={p === page ? "page" : undefined}
                  className={`flex h-9 min-w-9 items-center justify-center rounded-full px-3 transition-all duration-300 ${
                    p === page
                      ? "bg-brand-orange text-white"
                      : "border border-zinc-200 text-zinc-600 hover:border-brand-orange/50"
                  }`}
                >
                  {p}
                </Link>
              ))}
              {page < totalPages && (
                <Link href={pageHref(page + 1)} className="rounded-full border border-zinc-200 px-4 py-1.5 text-zinc-600 transition-colors hover:border-brand-orange/50">
                  Sau →
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}
