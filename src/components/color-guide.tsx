// Bảng màu dùng ở trang Hướng Dẫn. Màu gốc khai báo trong src/app/globals.css
// (dải sóng: hero-waves.tsx); đổi màu ở đó thì sửa cả danh sách này.
type Swatch = { name: string; hex: string; use: string };

const GROUPS: { title: string; note: string; colors: Swatch[] }[] = [
  {
    title: "Màu chính",
    note: "Xanh lá và nâu lấy từ logo, là hai màu nhận diện của Hiển Linh. Ưu tiên hai màu này khi in ấn, làm tài liệu.",
    colors: [
      { name: "Xanh lá", hex: "#00663E", use: "Tiêu đề, nút chính, mục menu đang xem" },
      { name: "Nâu", hex: "#5C3013", use: "Chữ menu, nhãn nhỏ, chữ “xem thêm”" },
      { name: "Xanh đậm", hex: "#00331F", use: "Nền chân trang, khi rê chuột vào nút xanh" },
    ],
  },
  {
    title: "Màu nhấn",
    note: "Màu cam không có trong logo, chỉ dùng để nút bấm và biểu tượng nổi bật.",
    colors: [
      { name: "Cam", hex: "#F2841E", use: "Nền nút Quyên Góp, nhãn, biểu tượng" },
      { name: "Cam đậm", hex: "#D96F10", use: "Khi rê chuột vào nút cam" },
      { name: "Cam nhạt", hex: "#F8BB83", use: "Biểu tượng và chữ ở chân trang" },
    ],
  },
  {
    title: "Màu nền",
    note: "Các màu sáng, dùng xen kẽ để trang vui tươi mà vẫn dễ đọc.",
    colors: [
      { name: "Trắng kem", hex: "#FFFBF1", use: "Nền chung của website" },
      { name: "Vàng nắng", hex: "#FFEDBF", use: "Nền đầu trang và cuối trang" },
      { name: "Xanh bạc hà", hex: "#D3F0DA", use: "Nền các phần xen kẽ" },
      { name: "Kem nhạt", hex: "#FDF8F0", use: "Khung trích dẫn, nhãn nhỏ" },
      { name: "Trắng", hex: "#FFFFFF", use: "Thẻ, thanh menu, biểu mẫu" },
    ],
  },
  {
    title: "Dải sóng đầu trang",
    note: "Dùng cùng màu xanh lá và cam ở trên, chuyển màu dần. Chỉ dùng cho dải sóng.",
    colors: [
      { name: "Vàng", hex: "#FFD98A", use: "Lớp trên cùng" },
      { name: "Vàng cam", hex: "#FFC45C", use: "Đoạn chuyển từ cam sang vàng" },
      { name: "Xanh tươi", hex: "#5FBF5F", use: "Phần sáng của dải xanh" },
      { name: "Xanh non", hex: "#92D36E", use: "Phần sáng nhất của dải xanh" },
    ],
  },
  {
    title: "Màu chữ và viền",
    note: "Các màu xám chính cho nội dung.",
    colors: [
      { name: "Xám đậm", hex: "#18181B", use: "Chữ quan trọng" },
      { name: "Xám vừa", hex: "#52525B", use: "Nội dung đoạn văn" },
      { name: "Xám nhạt", hex: "#71717A", use: "Chú thích, ngày tháng" },
      { name: "Xám viền", hex: "#E4E4E7", use: "Đường viền thẻ, ô nhập" },
    ],
  },
];

const RULES = [
  "Chữ trên nền trắng: dùng xanh lá, nâu hoặc xám. Không dùng chữ cam trên nền trắng vì khó đọc.",
  "Màu cam dành cho nền nút, nhãn và biểu tượng.",
  "Khi soạn bài viết, hạn chế đổi màu chữ. Nếu cần nhấn mạnh, chọn Xanh thương hiệu hoặc Nâu thương hiệu trong thanh công cụ.",
];

function rgb(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
}

export function ColorGuide() {
  return (
    <div className="mt-6 space-y-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8">
      {GROUPS.map((g) => (
        <div key={g.title}>
          <h3 className="font-semibold text-brand-brown">{g.title}</h3>
          <p className="mt-1 text-sm text-zinc-600">{g.note}</p>
          <ul className="mt-4 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            {g.colors.map((c) => (
              <li key={c.hex} className="flex gap-4">
                <span
                  aria-hidden
                  className="h-20 w-20 shrink-0 rounded-2xl ring-1 ring-inset ring-black/10"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="min-w-0 text-sm leading-snug">
                  <span className="block font-semibold text-zinc-900">{c.name}</span>
                  <span className="block font-semibold text-zinc-700">{c.hex}</span>
                  <span className="block text-xs text-zinc-500">RGB {rgb(c.hex)}</span>
                  <span className="mt-1 block text-zinc-600">{c.use}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="rounded-2xl bg-brand-mint/50 p-5">
        <h3 className="font-semibold text-brand-green">Quy tắc dùng màu</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700 marker:text-brand-green">
          {RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
