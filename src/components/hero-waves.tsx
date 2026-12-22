// Dải lụa xanh viền vàng ở chân hero, vẽ bằng SVG nên luôn sắc nét. Lớp cuối cùng
// màu nền trang để hero hòa vào phần bên dưới.
export function HeroWaves({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 280"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 -bottom-px w-full ${className}`}
    >
      <defs>
        <linearGradient id="lua-xanh">
          <stop offset="0" stopColor="#00331f" />
          <stop offset="0.38" stopColor="#00663e" />
          <stop offset="0.68" stopColor="#0a7d4e" />
          <stop offset="1" stopColor="#004a2c" />
        </linearGradient>
        <linearGradient id="lua-bong">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="vien-vang">
          <stop offset="0" stopColor="#d08a2a" />
          <stop offset="0.3" stopColor="#f7cf7a" />
          <stop offset="0.5" stopColor="#fff0c9" />
          <stop offset="0.75" stopColor="#eeb04e" />
          <stop offset="1" stopColor="#d08a2a" />
        </linearGradient>
        <linearGradient id="chi-vang">
          <stop offset="0" stopColor="#f7cf7a" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#f7cf7a" stopOpacity="0.12" />
          <stop offset="1" stopColor="#f7cf7a" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {/* Bóng lụa mờ phía sau */}
      <path className="hero-wave" fill="#00663e" fillOpacity="0.1" d="M0 48C240 66 420 150 640 184S1120 226 1440 140V280H0Z" />
      <g className="hero-wave [animation-delay:120ms]">
        <path fill="url(#vien-vang)" d="M0 92C240 100 400 166 640 198S1120 240 1440 172V280H0Z" />
        <path fill="url(#lua-xanh)" d="M0 97C240 106 400 171 640 202S1120 243 1440 178V280H0Z" />
        <path fill="url(#lua-bong)" d="M120 104C330 128 440 178 660 205S1120 244 1440 178C1200 262 900 262 660 240S330 170 120 104Z" />
        <g fill="none" stroke="url(#chi-vang)">
          <path d="M0 118C230 122 400 182 660 212S1120 250 1440 204" vectorEffect="non-scaling-stroke" />
          <path d="M0 135C238 137 406 190 670 218S1114 252 1440 211" vectorEffect="non-scaling-stroke" />
          <path d="M0 152C246 152 412 198 680 224S1108 254 1440 218" vectorEffect="non-scaling-stroke" />
          <path d="M0 169C254 167 418 206 690 230S1102 256 1440 225" vectorEffect="non-scaling-stroke" />
          <path d="M0 186C262 182 424 214 700 236S1096 258 1440 232" vectorEffect="non-scaling-stroke" />
        </g>
      </g>
      <path fill="var(--background)" d="M0 236C260 276 620 280 900 266S1280 238 1440 252V281H0Z" />
    </svg>
  );
}
