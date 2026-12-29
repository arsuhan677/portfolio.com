"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type ActionResult = { success: boolean; error?: string };

export async function addStat(formData: FormData): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const label = ((formData.get("label") as string) || "").trim();
    const value = ((formData.get("value") as string) || "").trim();
    const display_order =
      Number.parseInt(formData.get("display_order") as string, 10) || 0;

    if (!label || !value) {
      return { success: false, error: "Both label and value are required." };
    }

    const { error } = await supabase
      .from("stats")
      .insert([{ label, value, display_order }]);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/stats");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to add stat.",
    };
  }
}

export async function updateStat(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const label = ((formData.get("label") as string) || "").trim();
    const value = ((formData.get("value") as string) || "").trim();
    const display_order =
      Number.parseInt(formData.get("display_order") as string, 10) || 0;

    if (!label || !value) {
      return { success: false, error: "Both label and value are required." };
    }

    const { error } = await supabase
      .from("stats")
      .update({ label, value, display_order })
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/stats");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update stat.",
    };
  }
}

export async function deleteStat(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("stats").delete().eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/softzeniq");
    revalidatePath("/softzeniq/stats");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete stat.",
    };
  }
}
