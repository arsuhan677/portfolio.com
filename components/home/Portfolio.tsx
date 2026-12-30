import { getHomeProjects } from "@/lib/data/public";
import PortfolioCarousel from "./PortfolioCarousel";

export default async function Portfolio() {
  const projects = await getHomeProjects();
  return <PortfolioCarousel projects={projects || []} />;
}
