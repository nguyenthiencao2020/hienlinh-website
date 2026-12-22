"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { facilityGallery } from "@/lib/facility-gallery";
import type { Facility, GalleryPhoto } from "@/lib/types";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function readFacilityForm(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  return {
    name,
    slug: slugify(String(formData.get("slug") || name)),
    program_slug: String(formData.get("program_slug") ?? "").trim() || null,
    address: String(formData.get("address") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim(),
    cover_image_url: String(formData.get("cover_image_url") ?? "").trim() || null,
  };
}

// Chỉ nhận ảnh của website hoặc ảnh trong kho media của Supabase.
const PUBLIC_MEDIA = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`;

function storagePath(url: string) {
  if (url.startsWith("/images/")) return "site/" + url.slice("/images/".length);
  if (url.startsWith(PUBLIC_MEDIA)) return url.slice(PUBLIC_MEDIA.length);
  return null;
}

function readGallery(formData: FormData, name: string): GalleryPhoto[] | undefined {
  const raw = formData.get("gallery");
  if (typeof raw !== "string") return undefined;
  return (JSON.parse(raw) as GalleryPhoto[])
    .filter((p) => storagePath(String(p.src)) && storagePath(String(p.thumb)))
    .map((p) => ({ src: p.src, thumb: p.thumb, alt: String(p.alt ?? "").trim() || name }));
}

export async function createFacility(formData: FormData) {
  const values = readFacilityForm(formData);
  const supabase = await createClient();
  const { error } = await supabase.from("facilities").insert(values);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/hoat-dong");
  revalidatePath("/hoat-dong/[slug]", "page");
  revalidatePath("/co-so/[slug]", "page");
  revalidatePath("/lien-he");
  revalidatePath("/admin/co-so");
  redirect("/admin/co-so");
}

export async function updateFacility(id: string, formData: FormData) {
  const values = readFacilityForm(formData);
  const gallery = readGallery(formData, values.name);
  const supabase = await createClient();
  const { data: before } = await supabase.from("facilities").select("*").eq("id", id).maybeSingle<Facility>();
  const { error } = await supabase
    .from("facilities")
    .update({ ...values, ...(gallery && { gallery }), updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  // Ảnh bỏ khỏi album thì xoá hẳn tệp trong kho, để không còn xem được bằng link cũ.
  if (gallery && before) {
    const kept = new Set([values.cover_image_url, ...gallery.flatMap((p) => [p.src, p.thumb])]);
    const removed = facilityGallery(before)
      .flatMap((p) => [p.src, p.thumb])
      .filter((url) => !kept.has(url))
      .map(storagePath)
      .filter((path) => path !== null);
    if (removed.length) {
      const { error: removeError } = await supabase.storage.from("media").remove([...new Set(removed)]);
      if (removeError) throw new Error("Đã lưu album nhưng chưa xoá được tệp ảnh cũ: " + removeError.message);
    }
  }

  revalidatePath("/hoat-dong");
  revalidatePath("/hoat-dong/[slug]", "page");
  revalidatePath("/co-so/[slug]", "page");
  revalidatePath("/lien-he");
  revalidatePath("/admin/co-so");
  redirect("/admin/co-so");
}

export async function deleteFacility(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("facilities").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
  revalidatePath("/hoat-dong");
  revalidatePath("/hoat-dong/[slug]", "page");
  revalidatePath("/co-so/[slug]", "page");
  revalidatePath("/lien-he");
  revalidatePath("/admin/co-so");
}
