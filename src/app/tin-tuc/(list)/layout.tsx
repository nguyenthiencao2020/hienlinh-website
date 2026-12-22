import { PageHero } from "@/components/page-hero";

// Hero nằm ở layout để đứng yên khi đổi mục hoặc sang trang. Không dùng
// loading.tsx: màn hình chờ làm trang bị thay hai lần, nhìn giật.
export default function NewsListLayout({ children }: LayoutProps<"/tin-tuc">) {
  return (
    <div>
      <PageHero title="Tin Tức & Sự Kiện" crumbs={[{ label: "Tin Tức" }]} imageSrc="/images/hero-tin-tuc.webp" />
      {children}
    </div>
  );
}
