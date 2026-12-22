import Image from "@/components/fade-image";
import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";
import { SplitHero } from "@/components/split-hero";
import { SITE } from "@/lib/site-config";
import { ProgramCards } from "@/components/program-cards";
import { Reveal } from "@/components/reveal";
import { NewsCard } from "@/components/news-card";
import type { NewsPost, Program } from "@/lib/types";

export const revalidate = 60;

export default async function Home() {
  const supabase = createPublicClient();

  const [{ data: programs }, { data: news }] = await Promise.all([
    supabase
      .from("programs")
      .select("*")
      .order("sort_order", { ascending: true })
      .returns<Program[]>(),
    supabase
      .from("news")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(3)
      .returns<NewsPost[]>(),
  ]);

  return (
    <div>
      {/* Section 1: Hero */}
      <SplitHero
        size="lg"
        imageSrc="/images/hero-home.webp"
        imageAlt="Tình nguyện viên Hiển Linh trò chuyện, lắng nghe cùng các bạn trẻ"
        imagePosition="70% center"
        lightTouch
      >
        <span className="reveal is-visible rounded-full bg-brand-green/10 px-4 py-2 text-sm font-semibold text-brand-green">
          {SITE.fullName}
        </span>
        <h1 className="reveal is-visible mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-brand-green-dark sm:text-5xl xl:text-[4rem]">
          Nơi Ánh Sáng <br />
          <span className="text-brand-orange">Chạm</span> Trái Tim
        </h1>
        <p className="reveal is-visible mt-5 max-w-lg text-lg leading-relaxed text-zinc-600" style={{ animationDelay: "150ms" }}>
          Hiển Linh &quot;chạm&quot; những mảnh đời bất hạnh, yếu thế. Từ đó một hành trình mới mở ra bằng sự nâng đỡ,
          lắng nghe và đồng hành.
        </p>
        <div className="reveal is-visible mt-8 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
          <Link
            href="/hoat-dong"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-green-dark hover:shadow-lg hover:shadow-brand-green/30"
          >
            Khám phá thêm
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/tham-gia"
            className="rounded-full border border-brand-green/30 px-6 py-3.5 text-sm font-semibold text-brand-green transition-all duration-300 hover:border-brand-green hover:bg-white"
          >
            Trở thành tình nguyện viên
          </Link>
        </div>
      </SplitHero>

      {/* Section 2: Chúng tôi là ai */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 sm:items-center">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/about-story.webp"
              alt="Đội ngũ Hiển Linh đồng hành cùng cộng đồng"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(min-width: 640px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal delay={150}>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-brown">
              Chúng tôi là ai?
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-green">
              DNXH Hiển Linh
            </h2>
            <p className="mt-4 text-zinc-600">
              Mang tinh thần FMM — Doanh nghiệp Xã hội Hiển Linh với sứ mệnh lan
              tỏa yêu thương, lắng nghe thấu cảm và kết nối cộng đồng, Hiển Linh
              không ngừng đổi mới để tạo nên những giá trị bền vững. Mỗi sự
              &quot;Chạm&quot; là khởi đầu của một hành trình đồng hành, nâng đỡ và trao
              cơ hội, giúp những người yếu thế từng bước vươn lên trong cuộc
              sống.
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-1.5 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-brand-green-dark hover:shadow-lg"
            >
              Tìm hiểu thêm
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Hệ sinh thái */}
      <section className="section-mist px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="shrink-0">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-brown">
                — Các lĩnh vực hoạt động cốt lõi
              </p>
              <h2 className="mt-2 text-3xl font-bold text-brand-green">
                Hệ Sinh Thái Hiển Linh
              </h2>
            </div>
            <p className="max-w-2xl text-sm text-zinc-600">
              Mỗi hoạt động là một điểm chạm yêu thương - đồng hành - nâng đỡ.
              Thông qua giáo dục, y tế, hỗ trợ tâm lý, và các hoạt động xã hội và
              thiện nguyện, Hiển Linh mang tinh thần FMM, đồng hành cùng anh chị
              em đồng loại bằng những hành động cụ thể, thiết thực và bền vững.
            </p>
          </Reveal>
          <ProgramCards programs={programs ?? []} />
        </div>
      </section>

      {/* Section 4: Câu chuyện — khung ảnh nở rộng dần khi cuộn tới */}
      <section className="relative md:flex md:min-h-[44rem] md:items-end md:justify-center md:pb-10">
        <div className="photo-grow relative h-80 overflow-hidden md:absolute md:inset-0 md:h-auto">
          <Image
            src="/images/hero-page.webp"
            alt="Các em nhỏ nhận thiệp cùng người lớn tuổi trong hoạt động thiện nguyện của Hiển Linh"
            fill
            className="object-cover md:object-[center_85%]"
            sizes="100vw"
          />
        </div>
        <Reveal className="relative mx-8 -mt-12 max-w-3xl rounded-3xl bg-white p-6 text-center shadow-xl shadow-black/15 md:mx-10 md:mt-0">
          <h2 className="text-balance text-2xl font-bold text-brand-green sm:text-3xl">
            Lắng Nghe, Thấu Cảm, Lan Tỏa Yêu Thương
          </h2>
          <p className="mt-3 text-sm text-zinc-600">
            Mỗi hành trình yêu thương đều bắt đầu từ một trái tim biết lắng
            nghe, cảm thông và sẵn sàng đón nhận những thách đố của thời đại để
            cùng lan tỏa tình yêu thương và hy vọng.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <Link href="/thiep" className="rounded-full bg-brand-orange px-6 py-3 text-white transition-colors duration-300 hover:bg-brand-orange-dark">
              Gửi thiệp yêu thương
            </Link>
            <Link href="/about" className="rounded-full border border-brand-green/30 px-6 py-3 text-brand-green transition-colors duration-300 hover:border-brand-green">
              Về chúng tôi
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Section 5: Tin tức */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-brown">Cập nhật mới</p>
              <h2 className="mt-2 text-3xl font-bold text-brand-green">Tin tức &amp; Hoạt động</h2>
            </div>
            <Link href="/tin-tuc" className="shrink-0 text-sm font-medium text-brand-green hover:underline">
              Xem tất cả →
            </Link>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {(news ?? []).map((post, i) => (
              <Reveal key={post.id} delay={i * 80} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <NewsCard post={post} />
              </Reveal>
            ))}
            {!news?.length && (
              <p className="text-sm text-zinc-500">Chưa có bài viết nào được đăng.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
