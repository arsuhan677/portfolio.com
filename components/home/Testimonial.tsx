import { supabase } from "@/lib/supabase";
import { Reveal } from "../shared/Revel";

type TestimonialItem = {
  id?: string;
  name: string;
  role: string;
  quote: string;
  rating?: number;
};

const fallbackTestimonials: TestimonialItem[] = [
  {
    id: "fb-1",
    name: "Maya Chen",
    role: "Lumen AI",
    quote:
      "One step ahead. They've become an essential part of our product growth.",
  },
  {
    id: "fb-2",
    name: "Daniel Brooks",
    role: "Nexora SaaS",
    quote:
      "Incredible velocity and a team that truly cares. Our platform has never felt faster.",
  },
  {
    id: "fb-3",
    name: "Hannah Patel",
    role: "Veloce Commerce",
    quote:
      "They understood our goals and delivered beyond expectations. Highly recommend.",
  },
  {
    id: "fb-4",
    name: "Omar Farooq",
    role: "Kinetik Cloud",
    quote:
      "Clear communication, clean code, and real results. Everything you want in a tech partner.",
  },
];

function extractBrandName(role: string, fallbackIndex: number): string {
  const defaultBrands = ["nexora", "Veloce", "KINETIK", "PulseLab"];
  if (!role) return defaultBrands[fallbackIndex % defaultBrands.length];

  // Handle patterns like "CEO, Lumen AI" or "Founder at Nexora"
  if (role.includes(",")) {
    return role.split(",").slice(1).join(",").trim() || role;
  }
  if (/\bat\b/i.test(role)) {
    const parts = role.split(/\bat\b/i);
    return parts[parts.length - 1].trim() || role;
  }
  return role;
}

function BrandEmblem({ index, label }: { index: number; label: string }) {
  const variant = index % 4;

  return (
    <div className="inline-flex items-center gap-2 text-[#111536] select-none">
      {variant === 0 && (
        <svg viewBox="0 0 24 24" fill="none" className="size-4.5 shrink-0">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M5.5 10.5C8.5 8.5 11.5 12 14.5 10C17 8.5 18.5 10 19.5 11.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M5 14.5C8 12.5 11 16 14 14C16.5 12.5 18 14 19 15"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      )}
      {variant === 1 && (
        <svg viewBox="0 0 24 24" fill="none" className="size-4.5 shrink-0">
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.5M5.3 5.3L7.8 7.8M16.2 16.2L18.7 18.7M18.7 5.3L16.2 7.8M7.8 16.2L5.3 18.7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
      {variant === 2 && (
        <svg viewBox="0 0 24 24" fill="none" className="size-4.5 shrink-0">
          <path
            d="M12 3L19.5 6.5V12.5C19.5 16.8 16.3 20.1 12 21.5C7.7 20.1 4.5 16.8 4.5 12.5V6.5L12 3Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      )}
      {variant === 3 && (
        <svg viewBox="0 0 24 24" fill="none" className="size-4.5 shrink-0">
          <path
            d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 12L11 14.5L15.8 9.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="text-[13px] font-semibold tracking-[-0.02em] truncate max-w-[140px]">
        {label}
      </span>
    </div>
  );
}

export default async function Testimonial() {
  let dbTestimonials: TestimonialItem[] = [];
  try {
    const { data } = await supabase
      .from("testimonials")
      .select("id, name, role, quote, rating")
      .order("created_at", { ascending: false })
      .limit(4);
    if (data && data.length > 0) {
      dbTestimonials = data;
    }
  } catch {
    dbTestimonials = [];
  }

  const items: TestimonialItem[] =
    dbTestimonials.length >= 4
      ? dbTestimonials.slice(0, 4)
      : [...dbTestimonials, ...fallbackTestimonials].slice(0, 4);

  return (
    <section className="relative w-full py-14 sm:py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Heading ("Client take some / lovely words") */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#111536]"
            >
              <span className="block">
                <span>Client </span>
                <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.08em] text-[#283054]">
                  take some
                </span>
              </span>
              <span className="block mt-0.5">lovely words</span>
            </h2>

            <p className="mt-3 text-[12.5px] sm:text-[13.5px] text-[#454b66]">
              Heartfelt Feedback from Happy Clients
            </p>
          </div>
        </Reveal>

        {/* 4-Column Bento Feedback Grid Matching Upper 1440px Container */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((t, i) => {
            const isBlueCard = i % 2 === 0;
            const brandLabel = extractBrandName(t.role, i);

            return (
              <Reveal key={t.id || i} delay={i * 0.08} className="h-full">
                <figure
                  className={`group relative h-full overflow-hidden rounded-[20px] sm:rounded-[24px] p-5 sm:p-6 min-h-[260px] sm:min-h-[285px] lg:min-h-[300px] flex flex-col justify-between text-left border transition-all duration-300 hover:-translate-y-1.5 ${
                    isBlueCard
                      ? "border-[#dce4ff]/90 bg-gradient-to-b from-[#e4ecff] via-[#edf2ff] to-[#f4f7ff] shadow-[0_12px_32px_-18px_rgba(59,70,255,0.16)] hover:shadow-[0_22px_42px_-16px_rgba(59,70,255,0.22)]"
                      : "border-[#e7e9f2] bg-gradient-to-b from-[#edeef3] via-[#f4f5f8] to-[#f8f9fc] shadow-[0_12px_32px_-18px_rgba(20,24,58,0.08)] hover:shadow-[0_22px_42px_-16px_rgba(20,24,58,0.14)]"
                  }`}
                >
                  {/* Dotted Matrix Grid Overlay in Upper Card Zone */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[68%]"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255, 255, 255, 0.92) 1.5px, transparent 1.5px)",
                      backgroundSize: "12px 12px",
                      maskImage:
                        "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.75) 55%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.75) 55%, transparent 100%)",
                    }}
                  />

                  {/* Top Center Client Brand Emblem Inside Dotted Grid */}
                  <div className="relative z-10 flex-1 flex items-center justify-center pt-4 pb-6 transition-transform duration-300 group-hover:scale-105">
                    <BrandEmblem index={i} label={brandLabel} />
                  </div>

                  {/* Bottom-Left Quote + Subtle Author Credit */}
                  <div className="relative z-10 mt-auto">
                    <blockquote
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                      className="text-[13.5px] sm:text-[14.5px] font-medium text-[#111536] leading-[1.45] tracking-[-0.015em]"
                    >
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-2.5 text-[11px] font-medium text-[#5c6380]">
                      {t.name}
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
