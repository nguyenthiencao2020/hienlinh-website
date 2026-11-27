import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-config";
import { createPublicClient } from "@/lib/supabase/public";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createPublicClient();
  const [{ data: programs }, { data: facilities }, { data: news }] = await Promise.all([
    supabase.from("programs").select("slug, updated_at"),
    supabase.from("facilities").select("slug, updated_at"),
    supabase.from("news").select("slug, updated_at").eq("published", true),
  ]);

  const page = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
  });

  return [
    page("/"),
    page("/about"),
    page("/hoat-dong"),
    page("/tin-tuc"),
    page("/tham-gia"),
    page("/lien-he"),
    ...(programs ?? []).map((p) => page(`/hoat-dong/${p.slug}`, p.updated_at)),
    ...(facilities ?? []).map((f) => page(`/co-so/${f.slug}`, f.updated_at)),
    ...(news ?? []).map((n) => page(`/tin-tuc/${n.slug}`, n.updated_at)),
  ];
}
