import type { Facility, GalleryPhoto } from "@/lib/types";

// Album có sẵn của từng cơ sở (ảnh /images/gallery/<slug>-<số>.webp và bản nhỏ
// -nho.webp). Khi album được sửa trong trang quản trị thì dùng cột gallery.
// Cơ sở không có trong danh sách thì trang không hiện album. Phòng khám chưa có
// album vì ảnh chụp bệnh nhân cần được đồng ý trước.
const CAPTIONS: Record<string, string[]> = {
  "huynh-de-nhu-nghia": [
    "Các em vẫy chào trên cầu trong khuôn viên",
    "Các em thi đấu cờ vua",
    "Các em cùng học bên bàn",
    "Các em biểu diễn trên sân khấu",
    "Các em vui chơi ở cầu trượt",
  ],
  "mam-non-hien-linh": [
    "Các bé chơi trong khu vườn của trường",
    "Các bé xếp hàng đi giữa vườn hoa",
    "Các bé chơi ở sân vận động ngoài trời",
    "Các bé múa trên bãi cỏ",
    "Các bé làm đầu bếp nhí",
  ],
  "mam-non-anh-sang": [
    "Các bé xem múa lân trong sân trường",
    "Giờ học kỹ năng tự bảo vệ",
    "Các bé chơi xích đu ngoài sân",
    "Bữa ăn của các bé tại trường",
    "Hội trại Xa Mẹ Một Đêm",
    "Giới thiệu Trường Mầm Non Ánh Sáng",
    "Cô và các bé trên sân trường",
  ],
  "noi-tru-thanh-gia": [
    "Các em nội trú trước nhà",
    "Các em tập múa ngoài sân",
    "Các em cùng làm vườn",
    "Các em trong tà áo dài trắng",
  ],
  "noi-tru-thang-tien": ["Các em trong lớp học may", "Các em thực hành may", "Các em sinh hoạt chung"],
};

export function facilityGallery({ slug, gallery }: Pick<Facility, "slug" | "gallery">): GalleryPhoto[] {
  if (gallery) return gallery;
  return (CAPTIONS[slug] ?? []).map((alt, i) => ({
    src: `/images/gallery/${slug}-${i + 1}.webp`,
    thumb: `/images/gallery/${slug}-${i + 1}-nho.webp`,
    alt,
  }));
}
