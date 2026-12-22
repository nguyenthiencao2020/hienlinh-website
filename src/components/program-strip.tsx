import Link from "next/link";
import type { Program } from "@/lib/types";

// Thanh lối tắt tới các lĩnh vực, gối lên mép dưới hero Trang Chủ.
export function ProgramStrip({ programs }: { programs: Program[] }) {
  if (!programs.length) return null;
  return (
    <nav aria-label="Các lĩnh vực hoạt động" className="relative z-10 -mt-10 px-6">
      <ul className="mx-auto grid max-w-[77rem] grid-cols-2 gap-px overflow-hidden rounded-3xl bg-zinc-200 shadow-xl shadow-brand-green-dark/10 lg:grid-cols-5">
        {programs.map((p) => (
          <li key={p.id} className="bg-white max-lg:last:col-span-2">
            <Link
              href={`/hoat-dong/${p.slug}`}
              className="group flex h-full items-center justify-between gap-3 px-5 py-4 font-semibold sm:px-6 leading-snug text-brand-green transition-colors duration-300 hover:bg-brand-orange hover:text-white lg:min-h-20"
            >
              {p.name}
              <span className="text-brand-orange transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
