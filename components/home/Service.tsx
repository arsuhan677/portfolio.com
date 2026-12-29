import { createClient } from "@/utils/supabase/server";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../shared/Revel";

interface ServiceItem {
  slug: string;
  title: string;
  short_description: string;
}

const fallbackServices: ServiceItem[] = [
  {
    slug: "web",
    title: "Web & App Development",
    short_description:
      "We engineer scalable websites and custom web applications designed for speed, security, and conversions.",
  },
  {
    slug: "ads",
    title: "Performance & Paid Ads",
    short_description:
      "From Google Ads to Meta campaigns, we manage your budget efficiently, craft high-converting creatives, and iterate fast.",
  },
  {
    slug: "design",
    title: "UI / UX & Brand Systems",
    short_description:
      "We craft scroll-stopping interfaces, interactive prototypes, and cohesive product systems built to engage users.",
  },
  {
    slug: "seo",
    title: "SEO & Organic Growth",
    short_description:
      "We optimize technical architecture, content authority, and Core Web Vitals to compound high-intent organic traffic.",
  },
];

function ServiceGlossyIcon({ index }: { index: number }) {
  const variant = index % 4;

  // 1. 3D Glossy Analytics Cloud / Hub
  if (variant === 0) {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="size-12 sm:size-13 drop-shadow-[0_10px_18px_rgba(78,94,255,0.28)]">
        <defs>
          <linearGradient id="svcIcon0" x1="12" y1="12" x2="54" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A9B8FF" />
            <stop offset="45%" stopColor="#6370FF" />
            <stop offset="100%" stopColor="#2A44FF" />
          </linearGradient>
          <linearGradient id="svcAccent0" x1="18" y1="24" x2="46" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE1C8" />
            <stop offset="55%" stopColor="#FFA4CB" />
            <stop offset="100%" stopColor="#8975FF" />
          </linearGradient>
        </defs>
        <path
          d="M22 48H44C49.5 48 54 43.5 54 38C54 33 50.3 28.9 45.5 28.1C44.3 20.7 37.9 15 30.2 15C21.6 15 14.7 21.9 14.7 30.5C14.7 31 14.7 31.5 14.8 32C11.4 33.4 9 36.7 9 40.6C9 44.7 12.3 48 16.4 48H22Z"
          fill="url(#svcIcon0)"
        />
        <path
          d="M20 46H43C47.4 46 51 42.4 51 38C51 34 48 30.7 44 30.1C43.1 24.4 38.2 20 32.2 20C25.6 20 20.2 25.4 20.2 32C20.2 32.4 20.2 32.8 20.3 33.1C17.5 34.1 15.5 36.8 15.5 39.9C15.5 43.3 17.5 46 20 46Z"
          fill="url(#svcAccent0)"
          fillOpacity="0.88"
        />
        <path
          d="M24 34L30 28L35 32.5L42 25"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 2. 3D Glossy Thumbs-Up / Growth Boost
  if (variant === 1) {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="size-12 sm:size-13 drop-shadow-[0_10px_18px_rgba(92,80,255,0.28)]">
        <defs>
          <linearGradient id="svcIcon1" x1="14" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE1BA" />
            <stop offset="40%" stopColor="#FF7BB8" />
            <stop offset="75%" stopColor="#8065FF" />
            <stop offset="100%" stopColor="#2654FF" />
          </linearGradient>
          <linearGradient id="svcCuff1" x1="10" y1="28" x2="22" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CFD8FF" />
          </linearGradient>
        </defs>
        <rect x="11" y="29" width="11" height="20" rx="5" fill="url(#svcCuff1)" />
        <path
          d="M24 30.5L31.5 14.5C32.8 11.8 36.8 12.1 37.6 15C38.2 17.3 37.7 21.3 36.7 24H46.8C50.7 24 53.5 27.6 52.7 31.4L50 44.2C49.3 47.4 46.5 49.6 43.2 49.6H24V30.5Z"
          fill="url(#svcIcon1)"
        />
        <path
          d="M32 20.5C30.8 23.2 29.4 26 28 28.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </svg>
    );
  }

  // 3. 3D Glossy Bell / Engagement Emblem
  if (variant === 2) {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="size-12 sm:size-13 drop-shadow-[0_10px_18px_rgba(78,86,255,0.28)]">
        <defs>
          <linearGradient id="svcIcon2" x1="16" y1="12" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD89E" />
            <stop offset="35%" stopColor="#FF72B0" />
            <stop offset="70%" stopColor="#7C5CFF" />
            <stop offset="100%" stopColor="#1E58FF" />
          </linearGradient>
        </defs>
        <g transform="rotate(-14 32 32)">
          <circle cx="32" cy="50" r="6" fill="#D5DCFF" />
          <path
            d="M28 15C28 10.5 36 10.5 36 15"
            stroke="#FFBD86"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M32 14C23.5 14 18.5 20.2 17.8 28.4C17.2 34.4 14 37.8 12.4 39.8C11.2 41.6 12.9 44.5 16.4 44.8H47.6C51.1 44.5 52.8 41.6 51.6 39.8C50 37.8 46.8 34.4 46.2 28.4C45.5 20.2 40.5 14 32 14Z"
            fill="url(#svcIcon2)"
          />
          <path
            d="M22.5 22.5C20.8 26.8 20.4 31.5 19.3 35.2"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.5"
          />
          <circle cx="43" cy="14" r="3.5" fill="#F4F2FF" />
        </g>
      </svg>
    );
  }

  // 4. 3D Glossy Layered Content / Strategy Cards
  return (
    <svg viewBox="0 0 64 64" fill="none" className="size-12 sm:size-13 drop-shadow-[0_10px_18px_rgba(88,78,255,0.28)]">
      <defs>
        <linearGradient id="svcDocBack" x1="22" y1="10" x2="52" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE1B8" />
          <stop offset="55%" stopColor="#FF7BB2" />
          <stop offset="100%" stopColor="#A266FF" />
        </linearGradient>
        <linearGradient id="svcDocFront" x1="12" y1="20" x2="44" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8C4FF" />
          <stop offset="48%" stopColor="#6B68FF" />
          <stop offset="100%" stopColor="#294EFF" />
        </linearGradient>
      </defs>
      <rect
        x="22"
        y="10"
        width="26"
        height="32"
        rx="5"
        transform="rotate(10 35 26)"
        fill="url(#svcDocBack)"
      />
      <rect
        x="14"
        y="19"
        width="28"
        height="33"
        rx="5.5"
        transform="rotate(-8 28 35)"
        fill="url(#svcDocFront)"
      />
      <path
        d="M19 29L33 27M20 35L31 33.5M21 41L27 40"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export default async function Service() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("slug, title, short_description")
    .eq("status", "published")
    .order("display_order", { ascending: true })
    .limit(4);

  const items: ServiceItem[] =
    services && services.length >= 4
      ? services.slice(0, 4)
      : services && services.length > 0
      ? [
          ...services,
          ...fallbackServices.filter(
            (fb) => !services.some((sv) => sv.slug === fb.slug)
          ),
        ].slice(0, 4)
      : fallbackServices;

  return (
    <section
      className="relative w-full py-14 sm:py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--background) 0%, #e9e8fe 18%, #efeefe 52%, var(--background) 92%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Top Row: Split-Font Editorial Heading + Cobalt CTA Pill */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#111536]"
            >
              <span className="block">
                <span>Smart </span>
                <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em]">
                  Services
                </span>
              </span>
              <span className="block mt-0.5">
                <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em] pr-2">
                  That
                </span>
                <span>Drive Impact.</span>
              </span>
            </h2>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white h-[48px] sm:h-[50px] pl-5 pr-1.5 text-[13.5px] font-medium shadow-[0_14px_30px_-6px_rgba(59,70,255,0.45)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Let&apos;s Contact</span>
                <span className="size-8.5 sm:size-9 rounded-full bg-white text-[#111536] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.2}
                  />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>

        {/* 4-Card Services Grid (Alternating Crisp White & Soft Ice-Blue Cards) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((service, index) => {
            const isTinted = index % 2 === 1;

            return (
              <Reveal key={service.slug} delay={index * 0.08} className="h-full">
                <Link
                  href={`/services/${service.slug}`}
                  className={`group relative h-full flex flex-col items-center text-center rounded-2xl px-6 py-9 sm:py-11 border transition-all duration-300 hover:-translate-y-1.5 ${
                    isTinted
                      ? "border-[#dce3ff] bg-gradient-to-b from-[#edf1ff] via-[#e9eeff] to-[#e3e9ff] shadow-[0_12px_34px_-16px_rgba(62,84,225,0.14)] hover:shadow-[0_22px_45px_-14px_rgba(59,70,255,0.22)]"
                      : "border-white/95 bg-white/95 shadow-[0_12px_34px_-16px_rgba(32,42,120,0.08)] hover:shadow-[0_22px_45px_-14px_rgba(59,70,255,0.16)]"
                  }`}
                >
                  {/* 3D Glossy Icon */}
                  <div className="mb-5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-hover:-rotate-3">
                    <ServiceGlossyIcon index={index} />
                  </div>

                  {/* Card Title */}
                  <h3
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.025em] text-[#111536] leading-snug group-hover:text-[#3b46ff] transition-colors"
                  >
                    {service.title}
                  </h3>

                  {/* Card Description */}
                  <p className="mt-2.5 text-[12.5px] sm:text-[13px] text-[#454b66] leading-[1.55] line-clamp-3 max-w-[260px]">
                    {service.short_description}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
