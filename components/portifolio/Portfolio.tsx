import CTA from "@/components/home/CTA";
import PortfolioCatalog from "./PortfolioCatalog";
import PortfolioHeader from "./PortfolioHeader";

export default function Portfolio() {
  return (
    <div className="flex flex-col flex-1 w-full overflow-x-clip">
      <PortfolioHeader />
      <PortfolioCatalog projects={[]} categories={[]} />
      <CTA />
    </div>
  );
}
