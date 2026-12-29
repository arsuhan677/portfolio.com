import { createClient } from "@/utils/supabase/server";
import InquiriesView from "./InquiriesView";

export const dynamic = "force-dynamic";

export default async function InquiriesPage() {
  const supabase = await createClient();

  const [inquiriesRes, subscribersRes] = await Promise.all([
    supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  const missingTables = Boolean(inquiriesRes.error || subscribersRes.error);

  return (
    <InquiriesView
      inquiries={inquiriesRes.data || []}
      subscribers={subscribersRes.data || []}
      loadError={
        missingTables
          ? inquiriesRes.error?.message || subscribersRes.error?.message
          : undefined
      }
    />
  );
}
