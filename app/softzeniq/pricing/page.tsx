import { createClient } from "@/utils/supabase/server";
import PricingView from "./PricingView";

export const dynamic = "force-dynamic";

export default async function PricingDashboard() {
  const supabase = await createClient();
  const { data: plans, error } = await supabase
    .from("pricing_plans")
    .select("*")
    .order("created_at", { ascending: true });

  return <PricingView plans={plans || []} loadError={error?.message} />;
}
