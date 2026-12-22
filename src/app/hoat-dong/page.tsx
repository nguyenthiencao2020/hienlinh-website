import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { HIDDEN_FACILITIES_FILTER } from "@/lib/facilities";
import { createPublicClient } from "@/lib/supabase/public";
import { ProgramRow } from "@/components/program-row";
import { FacilityCard } from "@/components/facility-card";
import type { Facility, Program } from "@/lib/types";

export const metadata = { title: "Lĩnh Vực Hoạt Động" };

export const revalidate = 60;

export default async function ProgramsPage() {
  const supabase = createPublicClient();
  const [{ data: programs }, { data: facilities }] = await Promise.all([
    supabase.from("programs").select("*").order("sort_order", { ascending: true }).returns<Program[]>(),
    supabase.from("facilities").select("*").not("slug", "in", HIDDEN_FACILITIES_FILTER).order("sort_order", { ascending: true }).returns<Facility[]>(),
  ]);

  return (
    <div>
      <PageHero title="Lĩnh Vực Hoạt Động" crumbs={[{ label: "Lĩnh Vực Hoạt Động" }]} imageSrc="/images/hero-hoat-dong.webp" />

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="inline-block rounded-full bg-brand-mint/70 px-4 py-1.5 text-sm font-semibold text-brand-green">
                Sứ mệnh và hoạt động
              </p>
              <h2 className="mt-4 text-3xl font-bold text-brand-green-dark sm:text-4xl">Các lĩnh vực hoạt động</h2>
              <p className="mt-3 max-w-2xl text-zinc-600">
                Hành trình bền bỉ mang lại tri thức, sức khỏe, sự bình an và hơi ấm tình người cho từng mảnh đời.
              </p>
            </div>
            {!!programs?.length && !!facilities?.length && (
              <dl className="flex divide-x divide-zinc-200 rounded-2xl bg-white py-4 text-center shadow-sm ring-1 ring-black/5">
                {[
                  { label: "Lĩnh vực", value: programs.length },
                  { label: "Cơ sở", value: facilities.length },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col-reverse px-8">
                    <dt className="text-sm text-zinc-600">{s.label}</dt>
                    <dd className="font-heading text-2xl font-bold text-brand-green">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
          <div className="mt-10">
            <ProgramRow programs={programs ?? []} />
          </div>
        </div>
      </section>

      <section className="section-mint px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-brown">Hệ thống cơ sở</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-green">Các cơ sở của chúng tôi</h2>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {(facilities ?? []).map((facility, i) => (
              <Reveal
                key={facility.id}
                delay={i * 60}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <FacilityCard
                  facility={facility}
                  programName={programs?.find((p) => p.slug === facility.program_slug)?.name}
                />
              </Reveal>
            ))}
            {!facilities?.length && (
              <p className="text-sm text-zinc-500">
                Chưa có dữ liệu — cấu hình Supabase để hiển thị danh sách cơ sở.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
