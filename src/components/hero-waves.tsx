// Dải sóng nhiều lớp (vàng nhạt, cam, xanh lá) ở chân hero, vẽ bằng SVG nên luôn
// sắc nét. Lớp cuối cùng màu nền trang để hero hòa vào phần bên dưới.
export function HeroWaves({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 280"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 -bottom-px w-full ${className}`}
    >
      <defs>
        <linearGradient id="song-vang">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="song-cam">
          <stop offset="0" stopColor="#f2841e" />
          <stop offset="0.45" stopColor="#ffc45c" />
          <stop offset="1" stopColor="#ffe08f" />
        </linearGradient>
        <linearGradient id="song-xanh-sang">
          <stop offset="0" stopColor="#00803f" />
          <stop offset="0.45" stopColor="#5fbf5f" />
          <stop offset="0.75" stopColor="#92d36e" />
          <stop offset="1" stopColor="#3f9f45" />
        </linearGradient>
        <linearGradient id="song-xanh">
          <stop offset="0" stopColor="#00552f" />
          <stop offset="0.35" stopColor="#00663e" />
          <stop offset="0.7" stopColor="#3fa650" stopOpacity="0.6" />
          <stop offset="1" stopColor="#3fa650" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="song-xanh-phai">
          <stop offset="0.6" stopColor="#1c8a45" stopOpacity="0" />
          <stop offset="1" stopColor="#1c8a45" />
        </linearGradient>
      </defs>
      <path className="hero-wave" fill="url(#song-vang)" d="M0 0C150 70 300 125 540 170S1130 232 1440 160V280H0Z" />
      <path className="hero-wave [animation-delay:90ms]" fill="url(#song-cam)" d="M0 62C240 80 400 150 580 180S1110 252 1440 172V280H0Z" />
      <g className="hero-wave [animation-delay:180ms]">
        <path fill="url(#song-xanh-sang)" d="M0 80C190 98 330 156 540 184S1110 258 1440 180V280H0Z" />
        <path fill="url(#song-xanh)" d="M0 138C300 134 480 200 700 236S1000 268 1160 280H0Z" />
        <path fill="url(#song-xanh-phai)" d="M900 280C1080 236 1260 204 1440 210V280Z" />
        <path fill="#004426" fillOpacity="0.55" d="M0 188C180 186 340 222 520 280H0Z" />
      </g>
      <path fill="var(--background)" d="M0 246C240 284 620 282 900 264S1290 246 1440 268V281H0Z" />
    </svg>
  );
}
