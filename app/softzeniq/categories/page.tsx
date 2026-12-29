import { createClient } from "@/utils/supabase/server";
import CategoriesDashboard from "./CategoriesDashboard";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  return (
    <CategoriesDashboard
      categories={categories || []}
      loadError={error?.message}
    />
  );
}
