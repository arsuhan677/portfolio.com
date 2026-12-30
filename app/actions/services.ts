"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";

type ActionResult = { success: boolean; error?: string };

function normalizeSlug(raw: string, title: string): string {
  const source = (raw || title || "").toLowerCase().trim();
  return source
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseBenefits(raw: string): string[] {
  const trimmed = (raw || "").trim();
  if (!trimmed) return [];
  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item).trim()).filter(Boolean);
    }
  } catch {
    // Fallback to newline/comma-separated input
  }
  return trimmed
    .split(/\r?\n|,/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function addService(formData: FormData): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const title = ((formData.get("title") as string) || "").trim();
    const slug = normalizeSlug(
      ((formData.get("slug") as string) || "").trim(),
      title
    );
    const icon_name =
      ((formData.get("icon_name") as string) || "Code2").trim() || "Code2";
    const short_description = (
      (formData.get("short_description") as string) || ""
    ).trim();
    const description = ((formData.get("description") as string) || "").trim();
    const benefitsStr = (formData.get("benefits") as string) || "";
    const status = ((formData.get("status") as string) || "published").trim();
    const display_order =
      Number.parseInt(formData.get("display_order") as string, 10) || 0;

    if (!title || !slug) {
      return { success: false, error: "Title and valid slug are required." };
    }

    const benefits = parseBenefits(benefitsStr);

    const { error } = await supabase.from("services").insert({
      title,
      slug,
      icon_name,
      short_description,
      description,
      benefits,
      status,
      display_order,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("services", "max");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${slug}`);
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/services");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to add service.",
    };
  }
}

export async function updateService(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const title = ((formData.get("title") as string) || "").trim();
    const slug = normalizeSlug(
      ((formData.get("slug") as string) || "").trim(),
      title
    );
    const icon_name =
      ((formData.get("icon_name") as string) || "Code2").trim() || "Code2";
    const short_description = (
      (formData.get("short_description") as string) || ""
    ).trim();
    const description = ((formData.get("description") as string) || "").trim();
    const benefitsStr = (formData.get("benefits") as string) || "";
    const status = ((formData.get("status") as string) || "published").trim();
    const display_order =
      Number.parseInt(formData.get("display_order") as string, 10) || 0;

    if (!title || !slug) {
      return { success: false, error: "Title and valid slug are required." };
    }

    const benefits = parseBenefits(benefitsStr);

    const { error } = await supabase
      .from("services")
      .update({
        title,
        slug,
        icon_name,
        short_description,
        description,
        benefits,
        status,
        display_order,
      })
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("services", "max");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${slug}`);
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/services");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to update service.",
    };
  }
}

export async function deleteService(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("services").delete().eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("services", "max");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/services");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete service.",
    };
  }
}
