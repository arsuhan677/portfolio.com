import CTA from "@/components/home/CTA";
import PortfolioCatalog from "@/components/portifolio/PortfolioCatalog";
import PortfolioHeader from "@/components/portifolio/PortfolioHeader";
import { createClient } from "@/utils/supabase/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Work | Case Studies & Featured Projects",
  description:
    "Explore our work across high-performing web applications, mobile apps, SaaS platforms, and custom software engineered by SoftZeniq.",
  keywords: [
    "SoftZeniq work",
    "case studies",
    "software engineering portfolio",
    "web app design examples",
    "mobile app showcase",
  ],
  openGraph: {
    title: "Our Work | SoftZeniq",
    description:
      "Explore our work across high-performing web applications, mobile apps, SaaS platforms, and custom software engineered by SoftZeniq.",
  },
};

export default async function WorkPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  return (
    <div className="flex flex-col flex-1 w-full overflow-x-clip">
      <PortfolioHeader />
      <PortfolioCatalog
        projects={projects || []}
        categories={categories || []}
      />
      <CTA />
    </div>
  );
}
