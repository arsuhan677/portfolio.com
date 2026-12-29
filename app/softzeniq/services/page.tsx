import { createClient } from "@/utils/supabase/server";
import ServicesDashboard from "./ServicesDashboard";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const supabase = await createClient();

  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <ServicesDashboard
      services={services || []}
      loadError={error?.message}
    />
  );
}
