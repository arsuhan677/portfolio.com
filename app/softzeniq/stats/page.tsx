import { createClient } from "@/utils/supabase/server";
import StatsDashboard from "./StatsDashboard";

export const dynamic = "force-dynamic";

export default async function StatsPage() {
  const supabase = await createClient();
  const { data: stats, error } = await supabase
    .from("stats")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <StatsDashboard
      stats={stats || []}
      loadError={error?.message}
    />
  );
}
