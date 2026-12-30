import Articles from "@/components/home/Articles";
import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";
import GrowthSteps from "@/components/home/GrowthSteps";
import HeroSection from "@/components/home/HeroSection";
import Portfolio from "@/components/home/Portfolio";
import Service from "@/components/home/Service";
import Stats from "@/components/home/Stats";
import Testimonial from "@/components/home/Testimonial";

export const revalidate = 300;

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full overflow-x-clip">
      <HeroSection />
      <Stats />
      <Service />
      <GrowthSteps />
      <Portfolio />
      <Testimonial />
      <FAQ />
      <Articles />
      <CTA />
    </div>
  );
}
