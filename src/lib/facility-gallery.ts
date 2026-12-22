type GalleryPhoto = { src: string; thumb: string; alt: string };

// Album ảnh từng cơ sở: ảnh nằm ở public/images/gallery/<slug>-<số>.webp (lớn)
// và <slug>-<số>-nho.webp (nhỏ). Thêm ảnh: chép 2 tệp rồi thêm một dòng mô tả.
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
    "Các bé chơi xếp hình trong lớp",
    "Các bé chơi cát dưới bóng cây",
    "Các bé chơi cùng nhau ngoài hiên",
    "Các bé vui chơi ngoài sân",
  ],
  "noi-tru-thanh-gia": [
    "Các em nội trú trước nhà",
    "Các em tập múa ngoài sân",
    "Các em cùng làm vườn",
    "Các em trong tà áo dài trắng",
  ],
  "noi-tru-thang-tien": ["Các em trong lớp học may", "Các em thực hành may", "Các em sinh hoạt chung"],
};

export function facilityGallery(slug: string): GalleryPhoto[] {
  return (CAPTIONS[slug] ?? []).map((alt, i) => ({
    src: `/images/gallery/${slug}-${i + 1}.webp`,
    thumb: `/images/gallery/${slug}-${i + 1}-nho.webp`,
    alt,
  }));
}
