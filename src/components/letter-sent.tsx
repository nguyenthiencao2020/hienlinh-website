// Lời cảm ơn sau khi gửi tin nhắn: lá thư trượt vào phong bì rồi bay đi.
export function LetterSent({ children }: { children: string }) {
  return (
    <div role="status" className="flex min-h-72 flex-col items-center justify-center py-6 text-center">
      <div aria-hidden className="letter relative h-28 w-40">
        <div className="letter-fly absolute inset-0">
          <div className="absolute inset-0 rounded-xl bg-brand-orange-dark" />
          <div className="letter-paper absolute inset-x-3 bottom-3 h-24 space-y-2 rounded-lg bg-white p-4 shadow-md ring-1 ring-black/5">
            <div className="h-1.5 w-1/2 rounded bg-brand-green/60" />
            <div className="h-1.5 rounded bg-brand-green/20" />
            <div className="h-1.5 w-4/5 rounded bg-brand-green/20" />
          </div>
          <svg viewBox="0 0 160 112" className="absolute inset-0 h-full w-full">
            <path d="M0 24 80 74 160 24V100a12 12 0 0 1-12 12H12A12 12 0 0 1 0 100Z" className="fill-brand-orange" />
          </svg>
        </div>
      </div>
      <p className="mt-6 max-w-md text-lg font-semibold text-brand-green">{children}</p>
    </div>
  );
}
