import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { SplitHero } from "@/components/split-hero";

export function PageHero({
  title,
  subtitle,
  crumbs,
  imageSrc = "/images/hero-page.webp",
  imagePosition,
  morphName,
}: {
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  imageSrc?: string;
  imagePosition?: string;
  morphName?: string;
}) {
  // Tiêu đề bài viết thường dài: dùng cỡ chữ nhỏ hơn để không quá nhiều dòng.
  const titleSize = title.length > 40 ? "text-3xl" : "text-4xl xl:text-5xl";
  return (
    <SplitHero imageSrc={imageSrc} imagePosition={imagePosition} morphName={morphName}>
      <Breadcrumbs items={crumbs} className="reveal is-visible text-sm" />
      <h1 className={`reveal is-visible mt-4 text-balance font-bold leading-tight tracking-tight text-brand-green-dark ${titleSize}`}>
        {title}
      </h1>
      {subtitle && (
        <p className="reveal is-visible mt-4 text-lg text-zinc-600" style={{ animationDelay: "120ms" }}>
          {subtitle}
        </p>
      )}
    </SplitHero>
  );
}
