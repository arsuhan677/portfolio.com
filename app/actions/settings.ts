"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type ActionResult = { success: boolean; error?: string };

export async function updateSettings(
  formData: FormData
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    const header_logo = ((formData.get("header_logo") as string) || "").trim() || null;
    const footer_logo = ((formData.get("footer_logo") as string) || "").trim() || null;
    const favicon = ((formData.get("favicon") as string) || "").trim() || null;

    const { error } = await supabase.from("site_settings").upsert({
      id: 1,
      header_logo,
      footer_logo,
      favicon,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/", "layout");
    revalidatePath("/softzeniq/settings");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to update settings.",
    };
  }
}
