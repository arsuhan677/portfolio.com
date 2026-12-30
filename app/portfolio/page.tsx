import CTA from "@/components/home/CTA";
import PortfolioCatalog from "@/components/portifolio/PortfolioCatalog";
import PortfolioHeader from "@/components/portifolio/PortfolioHeader";
import { getPortfolioProjects, getPortfolioCategories } from "@/lib/data/public";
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

export const revalidate = 300;

export default async function WorkPage() {
  const [projects, categories] = await Promise.all([
    getPortfolioProjects(),
    getPortfolioCategories(),
  ]);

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