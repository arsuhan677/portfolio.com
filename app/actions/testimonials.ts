"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";

type ActionResult = { success: boolean; error?: string };

export async function addTestimonial(
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const name = ((formData.get("name") as string) || "").trim();
    const role = ((formData.get("role") as string) || "").trim();
    const quote = ((formData.get("quote") as string) || "").trim();
    const rawRating = Number.parseInt(formData.get("rating") as string, 10);
    const rating = Number.isFinite(rawRating)
      ? Math.min(5, Math.max(1, rawRating))
      : 5;

    if (!name || !role || !quote) {
      return { success: false, error: "Name, role, and quote are required." };
    }

    const { error } = await supabase.from("testimonials").insert({
      name,
      role,
      quote,
      rating,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("testimonials", "max");
    revalidatePath("/");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/testimonials");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to add testimonial.",
    };
  }
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("testimonials")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("testimonials", "max");
    revalidatePath("/");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/testimonials");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to delete testimonial.",
    };
  }
}

export async function updateTestimonial(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const name = ((formData.get("name") as string) || "").trim();
    const role = ((formData.get("role") as string) || "").trim();
    const quote = ((formData.get("quote") as string) || "").trim();
    const rawRating = Number.parseInt(formData.get("rating") as string, 10);
    const rating = Number.isFinite(rawRating)
      ? Math.min(5, Math.max(1, rawRating))
      : 5;

    if (!name || !role || !quote) {
      return { success: false, error: "Name, role, and quote are required." };
    }

    const { error } = await supabase
      .from("testimonials")
      .update({
        name,
        role,
        quote,
        rating,
      })
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateTag("testimonials", "max");
    revalidatePath("/");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/testimonials");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to update testimonial.",
    };
  }
}
