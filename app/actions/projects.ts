"use server";

import { createClient } from "@/utils/supabase/server";
import { getSupabaseErrorMessage } from "@/utils/supabase/errors";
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

async function handleImageUpload(
  supabase: Awaited<ReturnType<typeof createClient>>,
  formData: FormData,
  fallbackUrl: string
): Promise<string> {
  const imageFile = formData.get("image") as File | null;

  if (imageFile && imageFile.size > 0) {
    const fileExt = imageFile.name.split(".").pop() || "png";
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("softzeniq")
      .upload(fileName, imageFile, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      throw Object.assign(
        new Error(
          `Storage upload failed (bucket 'softzeniq'): ${error.message}`
        ),
        { cause: error }
      );
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("softzeniq").getPublicUrl(fileName);

    return publicUrl;
  }

  return fallbackUrl;
}

export async function addProject(formData: FormData): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const title = ((formData.get("title") as string) || "").trim();
    const rawSlug = ((formData.get("slug") as string) || "").trim();
    const slug = normalizeSlug(rawSlug, title);
    const category = ((formData.get("category") as string) || "Web").trim();
    const client = ((formData.get("client") as string) || "").trim();
    const summary = ((formData.get("summary") as string) || "").trim();
    const result = ((formData.get("result") as string) || "").trim();
    const tagsString = ((formData.get("tags") as string) || "").trim();
    const gradient =
      ((formData.get("gradient") as string) || "").trim() ||
      "linear-gradient(to bottom right, #3b82f6, #4f46e5)";
    const link = ((formData.get("link") as string) || "").trim();
    const imageUrlInput = ((formData.get("image_url") as string) || "").trim();
    const showOnHome = formData.get("show_on_home") === "on";

    if (!title || !slug) {
      return { success: false, error: "Title and valid slug are required." };
    }

    const tags = tagsString
      ? tagsString
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const image_url = await handleImageUpload(
      supabase,
      formData,
      imageUrlInput
    );

    const { error } = await supabase.from("projects").insert({
      title,
      slug,
      category,
      client,
      summary,
      result,
      tags,
      gradient,
      link: link || null,
      image_url: image_url || null,
      show_on_home: showOnHome,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("projects", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/work");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/projects");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: getSupabaseErrorMessage(error, "add project"),
    };
  }
}

export async function updateProject(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const title = ((formData.get("title") as string) || "").trim();
    const rawSlug = ((formData.get("slug") as string) || "").trim();
    const slug = normalizeSlug(rawSlug, title);
    const category = ((formData.get("category") as string) || "Web").trim();
    const client = ((formData.get("client") as string) || "").trim();
    const summary = ((formData.get("summary") as string) || "").trim();
    const result = ((formData.get("result") as string) || "").trim();
    const tagsString = ((formData.get("tags") as string) || "").trim();
    const gradient =
      ((formData.get("gradient") as string) || "").trim() ||
      "linear-gradient(to bottom right, #3b82f6, #4f46e5)";
    const link = ((formData.get("link") as string) || "").trim();
    const imageUrlInput = ((formData.get("image_url") as string) || "").trim();
    const showOnHome = formData.get("show_on_home") === "on";

    if (!title || !slug) {
      return { success: false, error: "Title and valid slug are required." };
    }

    const tags = tagsString
      ? tagsString
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const image_url = await handleImageUpload(
      supabase,
      formData,
      imageUrlInput
    );

    const { error } = await supabase
      .from("projects")
      .update({
        title,
        slug,
        category,
        client,
        summary,
        result,
        tags,
        gradient,
        link: link || null,
        image_url: image_url || null,
        show_on_home: showOnHome,
      })
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("projects", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/work");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/projects");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: getSupabaseErrorMessage(error, "update project"),
    };
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("projects", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath("/work");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/projects");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: getSupabaseErrorMessage(error, "delete project"),
    };
  }
}
