import { createClient } from "@/utils/supabase/server";
import SettingsForm from "./SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsDashboard() {
  const supabase = await createClient();
  const { data: settings, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  return (
    <div className="max-w-[1440px] mx-auto">
      <SettingsForm
        initialData={settings || undefined}
        loadError={error?.message}
      />
    </div>
  );
}
