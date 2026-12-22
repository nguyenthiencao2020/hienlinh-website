import type { Metadata } from "next";
import { CardMaker } from "./card-maker";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "Thiệp Một Chạm Yêu Thương",
  description: "Chọn một lời nhắn, ghi tên bạn và tạo thiệp yêu thương của Hiển Linh để gửi tới người thân, bạn bè.",
};

export default function CardPage() {
  return (
    <div className="-mt-(--header-h) bg-gradient-to-b from-brand-sun to-transparent to-[32rem] px-6 pb-12 pt-[calc(var(--header-h)+2.5rem)] lg:pb-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ label: "Thiệp yêu thương" }]} className="text-sm" />
        <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-brand-green-dark xl:text-5xl">
          Thiệp Một <span className="text-brand-orange">Chạm</span> Yêu Thương
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600">
          Chọn lời nhắn và ảnh, ghi tên bạn, rồi gửi thiệp tới người bạn thương.
        </p>
        <CardMaker />
      </div>
    </div>
  );
}
