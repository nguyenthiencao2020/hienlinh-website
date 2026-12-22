export const SITE = {
  name: "Hiển Linh",
  fullName: "Doanh Nghiệp Xã Hội Hiển Linh",
  // Theo Giấy chứng nhận đăng ký doanh nghiệp (MSDN 0319198731).
  address: "106/11-106/11A Nguyễn Hồng, Phường Bình Lợi Trung, TP. Hồ Chí Minh",
  phone: "0388 478 772",
  email: "contact@hienlinh-fmm.org",
  website: "hienlinh-fmm.org",
  // Điền link thật khi có. Facebook/YouTube để trống sẽ hiện icon giữ chỗ
  // (không bấm được); "other" để trống thì không hiển thị.
  socials: {
    facebook: "",
    youtube: "",
    other: "",
  },
  // Tài khoản nhận ủng hộ (trang Tham Gia). Mục nào để trống sẽ hiện "Đang cập
  // nhật". qrImage: đường dẫn ảnh trong thư mục public, VD "/images/qr.png".
  bank: {
    accountName: "",
    accountNumber: "",
    bankName: "",
    transferNote: "",
    qrImage: "",
  },
};

export const MAIN_NAV = [
  { href: "/", label: "Trang Chủ" },
  { href: "/about", label: "Về Chúng Tôi" },
  { href: "/hoat-dong", label: "Lĩnh Vực Hoạt Động" },
  { href: "/tin-tuc", label: "Tin Tức" },
  { href: "/tham-gia", label: "Tham Gia" },
  { href: "/lien-he", label: "Liên Hệ" },
];

export const FOOTER_LINKS = [
  { href: "/about", label: "Về Chúng Tôi" },
  { href: "/hoat-dong", label: "Lĩnh Vực Hoạt Động" },
  { href: "/tin-tuc", label: "Tin Tức" },
  { href: "/tham-gia", label: "Tham Gia" },
  { href: "/lien-he", label: "Liên Hệ" },
  { href: "/thiep", label: "Thiệp Yêu Thương" },
];
