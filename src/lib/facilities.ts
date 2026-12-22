// Cơ sở không hiển thị trên website công khai (theo yêu cầu của Hiển Linh).
// Dữ liệu vẫn còn trong Supabase; bỏ slug khỏi danh sách này là hiện lại.
export const HIDDEN_FACILITY_SLUGS = ["luu-xa-emmanuel", "noi-tru-thanh-my"];

// Dùng với .not("slug", "in", HIDDEN_FACILITIES_FILTER) của Supabase.
export const HIDDEN_FACILITIES_FILTER = `(${HIDDEN_FACILITY_SLUGS.join(",")})`;

// Đoạn giới thiệu TẠM, chỉ dùng khi mô tả trong Supabase còn trống. Khi nhân sự
// nhập nội dung chính thức trong /admin, đoạn đó tự thay thế đoạn tạm.
export const FACILITY_PLACEHOLDER_INTROS: Record<string, string> = {
  "noi-tru-thang-tien":
    "Nhà Nội Trú Thăng Tiến tại Gia Lai là nơi ở dành cho các em nữ người đồng bào, giúp các em có điều kiện đến trường, nâng cao hiểu biết và phát triển bản thân.",
  "phong-kham-suoi-thong":
    "Phòng Khám Suối Thông tại Đơn Dương là phòng khám từ thiện, đồng hành cùng những anh chị em có hoàn cảnh khó khăn trong việc chăm sóc và bảo vệ sức khỏe.",
  "huynh-de-nhu-nghia":
    "Mái Ấm Huynh Đệ Như Nghĩa là mái nhà dành cho người khiếm thị, nơi mỗi người được đón nhận, nâng đỡ và sống trong tình huynh đệ.",
  "mam-non-anh-sang":
    "Mầm Non Ánh Sáng là nơi các em nhỏ được chăm sóc, vui chơi và học tập trong tình yêu thương.",
  "mam-non-hien-linh":
    "Mầm Non Hiển Linh là nơi các em nhỏ được chăm sóc, vui chơi và học tập trong tình yêu thương.",
  "noi-tru-thanh-gia":
    "Nhà Nội Trú Thánh Gia là nơi ở an toàn dành cho các em nữ, giúp các em yên tâm theo đuổi việc học.",
};

// Số điện thoại riêng của cơ sở (chỉ thêm số do cơ sở cung cấp để công khai).
export const FACILITY_PHONES: Record<string, string> = {
  "mam-non-anh-sang": "0373 876 820",
};
