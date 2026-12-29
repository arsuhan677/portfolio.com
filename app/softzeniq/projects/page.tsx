import { createClient } from "@/utils/supabase/server";
import { getSupabaseErrorMessage } from "@/utils/supabase/errors";
import DashboardView from "./DashboardView";

export const dynamic = "force-dynamic";

export default async function ProjectsDashboard() {
  const supabase = await createClient();

  const [projectsRes, categoriesRes] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase.from("categories").select("*").order("name", { ascending: true }),
  ]);

  return (
    <DashboardView
      projects={projectsRes.data || []}
      categories={categoriesRes.data || []}
      loadError={projectsRes.error
        ? getSupabaseErrorMessage(projectsRes.error, "load projects")
        : undefined}
    />
  );
}
