"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";

type ActionResult = { success: boolean; error?: string };

function normalizeSlug(raw: string, name: string): string {
  const source = (raw || name || "").toLowerCase().trim();
  return source
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function addCategory(formData: FormData): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const name = ((formData.get("name") as string) || "").trim();
    const slug = normalizeSlug(
      ((formData.get("slug") as string) || "").trim(),
      name
    );

    if (!name || !slug) {
      return { success: false, error: "Category name and slug are required." };
    }

    const { error } = await supabase.from("categories").insert({
      name,
      slug,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("categories", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/categories");
    revalidatePath("/softzeniq/projects");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to add category.",
    };
  }
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("categories").delete().eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("categories", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/categories");
    revalidatePath("/softzeniq/projects");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete category.",
    };
  }
}

export async function updateCategory(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const name = ((formData.get("name") as string) || "").trim();
    const slug = normalizeSlug(
      ((formData.get("slug") as string) || "").trim(),
      name
    );

    if (!name || !slug) {
      return { success: false, error: "Category name and slug are required." };
    }

    const { error } = await supabase
      .from("categories")
      .update({
        name,
        slug,
      })
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("categories", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/categories");
    revalidatePath("/softzeniq/projects");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to update category.",
    };
  }
}
