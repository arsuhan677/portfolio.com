import { createClient } from "@/utils/supabase/server";
import PortfolioCarousel from "./PortfolioCarousel";

export default async function Portfolio() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("show_on_home", true)
    .order("created_at", { ascending: false });

  return <PortfolioCarousel projects={projects || []} />;
}
