import { Reveal } from "../shared/Revel";

const milestones = [
  {
    phase: "Phase 01",
    title: "Technical Discovery & Scope",
    text: "We map requirements, user flows, data architecture, and delivery milestones before writing production code.",
  },
  {
    phase: "Phase 02",
    title: "Design System & Prototype",
    text: "Component-driven UI/UX validated early so engineering builds from clear specs instead of guesswork.",
  },
  {
    phase: "Phase 03",
    title: "Iterative Engineering Sprints",
    text: "Weekly staging deployments with clean TypeScript, automated checks, and transparent progress reviews.",
  },
  {
    phase: "Phase 04",
    title: "Launch, Monitoring & Scale",
    text: "Production deployment, observability, performance optimization, and ongoing feature evolution.",
  },
];

export default function Timeline() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="block text-[11.5px] font-medium text-[#5c6380] mb-3">
            How We Deliver
          </span>
          <h2
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="text-[32px] sm:text-[42px] md:text-[46px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#111536]"
          >
            <span>From </span>
            <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em] text-[#3b46ff]">
              architecture
            </span>
            <span> to production</span>
          </h2>
        </div>

        <div className="relative mt-12 max-w-3xl mx-auto pl-8 sm:pl-10">
          <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#3b46ff] via-[#8d96ff] to-transparent" />
          {milestones.map((item, index) => (
            <Reveal key={item.phase} delay={index * 0.05}>
              <div className="relative pb-10 last:pb-0">
                <span className="absolute -left-[26px] sm:-left-[34px] top-1.5 h-3 w-3 rounded-full bg-[#3b46ff] ring-4 ring-background" />
                <div className="text-xs font-mono text-[#3b46ff] uppercase tracking-wider font-semibold">
                  {item.phase}
                </div>
                <h3
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  className="mt-1 font-semibold text-lg text-[#111536]"
                >
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#4e5570] leading-relaxed">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
