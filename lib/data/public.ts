import { unstable_cache } from "next/cache";
import { supabase } from "@/lib/supabase";

export const getHomeProjects = unstable_cache(
  async () => {
    try {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("show_on_home", true)
        .order("created_at", { ascending: false });
      return data ?? [];
    } catch {
      return [];
    }
  },
  ["home-projects"],
  { tags: ["projects"], revalidate: 300 }
);

export const getHomeServices = unstable_cache(
  async () => {
    try {
      const { data } = await supabase
        .from("services")
        .select("slug, title, short_description")
        .eq("status", "published")
        .order("display_order", { ascending: true })
        .limit(4);
      return data ?? [];
    } catch {
      return [];
    }
  },
  ["home-services"],
  { tags: ["services"], revalidate: 300 }
);

export const getHomeTestimonials = unstable_cache(
  async () => {
    try {
      const { data } = await supabase
        .from("testimonials")
        .select("id, name, role, quote, rating")
        .order("created_at", { ascending: false })
        .limit(4);
      return data ?? [];
    } catch {
      return [];
    }
  },
  ["home-testimonials"],
  { tags: ["testimonials"], revalidate: 300 }
);

export const getPortfolioProjects = unstable_cache(
  async () => {
    try {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });
      return data ?? [];
    } catch {
      return [];
    }
  },
  ["portfolio-projects"],
  { tags: ["projects"], revalidate: 300 }
);

export const getPortfolioCategories = unstable_cache(
  async () => {
    try {
      const { data } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true });
      return data ?? [];
    } catch {
      return [];
    }
  },
  ["portfolio-categories"],
  { tags: ["categories"], revalidate: 300 }
);