"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type ActionResult = { success: boolean; error?: string };

function parseFeatures(raw: string): string[] {
  const trimmed = (raw || "").trim();
  if (!trimmed) return [];
  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) {
      return parsed.map((f) => String(f).trim()).filter(Boolean);
    }
  } catch {
    // Fallback to comma-separated features
  }
  return trimmed
    .split(",")
    .map((f) => f.trim())
    .filter(Boolean);
}

export async function addPricingPlan(
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const name = ((formData.get("name") as string) || "").trim();
    const price = ((formData.get("price") as string) || "").trim();
    const period = ((formData.get("period") as string) || "").trim();
    const desc = ((formData.get("desc") as string) || "").trim();
    const featuresString = (formData.get("features") as string) || "";
    const cta = ((formData.get("cta") as string) || "").trim();
    const highlight = formData.get("highlight") === "on";

    if (!name || !price || !desc || !cta) {
      return {
        success: false,
        error: "Plan name, price, description, and CTA button text are required.",
      };
    }

    const features = parseFeatures(featuresString);

    const { error } = await supabase.from("pricing_plans").insert({
      name,
      price,
      period,
      desc,
      features,
      cta,
      highlight,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/pricing");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to add pricing plan.",
    };
  }
}

export async function deletePricingPlan(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("pricing_plans")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/pricing");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to delete pricing plan.",
    };
  }
}

export async function updatePricingPlan(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const name = ((formData.get("name") as string) || "").trim();
    const price = ((formData.get("price") as string) || "").trim();
    const period = ((formData.get("period") as string) || "").trim();
    const desc = ((formData.get("desc") as string) || "").trim();
    const featuresString = (formData.get("features") as string) || "";
    const cta = ((formData.get("cta") as string) || "").trim();
    const highlight = formData.get("highlight") === "on";

    if (!name || !price || !desc || !cta) {
      return {
        success: false,
        error: "Plan name, price, description, and CTA button text are required.",
      };
    }

    const features = parseFeatures(featuresString);

    const { error } = await supabase
      .from("pricing_plans")
      .update({
        name,
        price,
        period,
        desc,
        features,
        cta,
        highlight,
      })
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/pricing");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to update pricing plan.",
    };
  }
}
