import { createClient } from "@/utils/supabase/server";
import TestimonialView from "./TestimonialView";

export const dynamic = "force-dynamic";

export default async function TestimonialsDashboard() {
  const supabase = await createClient();
  const { data: testimonials, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <TestimonialView
      testimonials={testimonials || []}
      loadError={error?.message}
    />
  );
}
