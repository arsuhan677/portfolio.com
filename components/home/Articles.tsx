"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

type ArticleItem = {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  takeaways: string[];
  artVariant: 0 | 1 | 2;
};

const articlesData: ArticleItem[] = [
  {
    id: "leads-performance-web",
    date: "Dec 18, 2026",
    category: "Design",
    title: "How high-converting product pages capture more qualified leads",
    excerpt:
      "Fast load times, clear value framing, and frictionless inquiry flows work together to lift conversion rates without increasing ad spend.",
    readTime: "4 min read",
    takeaways: [
      "Keep hero messaging scannable in under three seconds with concrete outcomes.",
      "Replace generic contact forms with contextual inquiry pills and instant booking links.",
      "Maintain sub-second LCP on mobile devices to prevent bounce from paid traffic.",
    ],
    artVariant: 0,
  },
  {
    id: "saas-onboarding-velocity",
    date: "Dec 12, 2026",
    category: "Engineering",
    title: "Practical ways to improve SaaS onboarding and user activation",
    excerpt:
      "Thoughtful architecture and progressive onboarding checklists turn first-time signups into daily active users.",
    readTime: "5 min read",
    takeaways: [
      "Let new workspaces preview real dashboards immediately instead of gating behind empty screens.",
      "Pre-populate realistic sample data while async integrations sync in the background.",
      "Instrument drop-off steps early using lightweight server-side event logging.",
    ],
    artVariant: 1,
  },
  {
    id: "technical-seo-traffic",
    date: "Dec 04, 2026",
    category: "SEO",
    title: "Simple architecture upgrades to boost organic search traffic",
    excerpt:
      "Server-rendered routes, structured metadata, and clean Core Web Vitals give your product compounding organic visibility.",
    readTime: "4 min read",
    takeaways: [
      "Serve semantic HTML and dynamic OpenGraph metadata directly from Next.js Server Components.",
      "Eliminate layout shift (CLS) by reserving explicit aspect ratios on showcase media.",
      "Structure service pages around buyer search intent with internal cross-links.",
    ],
    artVariant: 2,
  },
  {
    id: "design-systems-scale",
    date: "Nov 26, 2026",
    category: "UI / UX",
    title: "Why modular design tokens speed up full-stack product sprints",
    excerpt:
      "Shared typography scales and reusable surface tokens eliminate guesswork between design reviews and production builds.",
    readTime: "6 min read",
    takeaways: [
      "Define surface, border, and accent scales once in CSS variables before building pages.",
      "Standardize card aspect ratios and container widths across desktop and mobile viewports.",
      "Ship accessible keyboard and focus states cleanly as default component behavior.",
    ],
    artVariant: 0,
  },
  {
    id: "nextjs-edge-performance",
    date: "Nov 19, 2026",
    category: "Architecture",
    title: "Designing resilient database schemas for multi-tenant SaaS apps",
    excerpt:
      "Clean relational modeling and strict row-level security prevent costly migrations as your customer base scales.",
    readTime: "7 min read",
    takeaways: [
      "Enforce tenant isolation at the PostgreSQL row-level security layer from day one.",
      "Separate read-heavy showcase queries from transactional write workflows.",
      "Index display ordering and status columns to keep landing pages instantaneous.",
    ],
    artVariant: 1,
  },
  {
    id: "mobile-cross-platform",
    date: "Nov 11, 2026",
    category: "Mobile",
    title: "Shipping native-feel iOS and Android apps from one TypeScript core",
    excerpt:
      "Sharing validation logic, API types, and state models lets lean product teams deliver across web and mobile simultaneously.",
    readTime: "5 min read",
    takeaways: [
      "Share Zod validation schemas and TypeScript contracts between web and React Native apps.",
      "Prioritize offline-friendly optimistic UI for core mobile workflows.",
      "Automate preview builds cleanly for weekly stakeholder testing.",
    ],
    artVariant: 2,
  },
];

function ArticleCoverArt({ variant }: { variant: 0 | 1 | 2 }) {
  const uid = useId().replace(/:/g, "");

  // 1. Vibrant Blue Particle Mesh Wave
  if (variant === 0) {
    return (
      <svg
        viewBox="0 0 600 380"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        <defs>
          <linearGradient id={`artBg0-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1437c9" />
            <stop offset="55%" stopColor="#2659f5" />
            <stop offset="100%" stopColor="#4387ff" />
          </linearGradient>
          <radialGradient id={`artGlow0-${uid}`} cx="55%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#72f2ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1c4be0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="380" fill={`url(#artBg0-${uid})`} />
        <rect width="600" height="380" fill={`url(#artGlow0-${uid})`} />
        {Array.from({ length: 22 }).map((_, i) => {
          const yOffset = 50 + i * 13;
          return (
            <path
              key={i}
              d={`M -20 ${yOffset + 90} C 130 ${yOffset - 60}, 280 ${yOffset + 120}, 440 ${yOffset - 40} S 580 ${yOffset + 40}, 630 ${yOffset - 30}`}
              fill="none"
              stroke="#97f7ff"
              strokeWidth="1.5"
              strokeDasharray="2 5"
              strokeOpacity={0.28 + (i % 5) * 0.12}
            />
          );
        })}
      </svg>
    );
  }

  // 2. Iridescent Chrome & Pearl-Rose Fluid Wave
  if (variant === 1) {
    return (
      <svg
        viewBox="0 0 600 380"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        <defs>
          <linearGradient id={`artBg1-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f4162" />
            <stop offset="50%" stopColor="#3b789d" />
            <stop offset="100%" stopColor="#efd5df" />
          </linearGradient>
          <radialGradient id={`artOrb1-${uid}`} cx="42%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#051c2e" />
            <stop offset="35%" stopColor="#26688f" />
            <stop offset="62%" stopColor="#9cc3d5" />
            <stop offset="82%" stopColor="#ffe1ee" />
            <stop offset="100%" stopColor="#f5c6dc" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`artSwirl1-${uid}`} cx="65%" cy="18%" r="48%">
            <stop offset="0%" stopColor="#1b0b1a" />
            <stop offset="40%" stopColor="#ff74b8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="380" fill={`url(#artBg1-${uid})`} />
        <ellipse cx="290" cy="210" rx="290" ry="220" fill={`url(#artOrb1-${uid})`} />
        <ellipse cx="380" cy="40" rx="240" ry="150" fill={`url(#artSwirl1-${uid})`} />
        <circle cx="170" cy="182" r="14" fill="#d8f0fb" fillOpacity="0.85" />
        <circle cx="166" cy="178" r="6" fill="#0d314d" fillOpacity="0.6" />
      </svg>
    );
  }

  // 3. Textured Sunlight Shadow Diagonal Cobalt Stripes
  return (
    <svg
      viewBox="0 0 600 380"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id={`artBg2-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#12477c" />
          <stop offset="55%" stopColor="#296aa3" />
          <stop offset="100%" stopColor="#0f3e6e" />
        </linearGradient>
        <linearGradient id={`artBeam2-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bfe4ff" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#e3f3ff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#9cccf4" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill={`url(#artBg2-${uid})`} />
      <g transform="rotate(-24 300 190)" opacity="0.9">
        <rect x="-80" y="-40" width="90" height="520" rx="28" fill={`url(#artBeam2-${uid})`} />
        <rect x="70" y="-80" width="115" height="560" rx="34" fill={`url(#artBeam2-${uid})`} />
        <rect x="240" y="-60" width="85" height="540" rx="26" fill={`url(#artBeam2-${uid})`} />
        <rect x="385" y="-50" width="120" height="540" rx="36" fill={`url(#artBeam2-${uid})`} />
      </g>
    </svg>
  );
}

export default function Articles() {
  const [showAll, setShowAll] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedArticle]);

  const visibleArticles = showAll ? articlesData : articlesData.slice(0, 3);

  return (
    <section className="relative w-full py-14 sm:py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Top Row: Read article + All Articles Pill Button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h2
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.05] text-[#111536]"
            >
              Read article
            </h2>
            <p className="mt-2 text-[12.5px] sm:text-[13.5px] text-[#454b66]">
              Real results, and expert insights to help your brand.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-2.5 self-start sm:self-auto text-[13px] sm:text-[13.5px] font-medium text-[#111536] hover:text-[#3b46ff] transition-colors cursor-pointer"
          >
            <span>{showAll ? "Show Less" : "All Articles"}</span>
            <span className="size-8.5 rounded-full bg-[#3b46ff] group-hover:bg-[#2f3aeb] text-white flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(59,70,255,0.48)] transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
              />
            </span>
          </button>
        </motion.div>

        {/* 3-Column Articles Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {visibleArticles.map((article, idx) => (
            <motion.button
              key={article.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelectedArticle(article)}
              className="group text-left flex flex-col cursor-pointer focus:outline-none"
            >
              {/* Rounded Abstract Art Thumbnail */}
              <div className="w-full aspect-[16/10.5] overflow-hidden rounded-2xl bg-[#edf1ff] shadow-[0_12px_30px_-16px_rgba(17,21,54,0.16)] transition-shadow duration-300 group-hover:shadow-[0_20px_42px_-16px_rgba(59,70,255,0.24)]">
                <ArticleCoverArt variant={article.artVariant} />
              </div>

              {/* Meta Line */}
              <div className="mt-3.5 text-[11px] sm:text-[11.5px] font-medium text-[#555c78]">
                <span>{article.date}</span>
                <span className="mx-1.5 text-[#9aa0bc]">•</span>
                <span>{article.category}</span>
              </div>

              {/* Headline */}
              <h3
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
                className="mt-1.5 text-[18px] sm:text-[20px] lg:text-[22px] font-semibold tracking-[-0.03em] leading-[1.24] text-[#111536] group-hover:text-[#3b46ff] transition-colors line-clamp-2"
              >
                {article.title}
              </h3>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070a23]/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white border border-[#e3e8fc] shadow-[0_28px_70px_-14px_rgba(12,16,52,0.38)] overflow-hidden text-left"
            >
              <div className="relative aspect-[16/7.5] w-full overflow-hidden">
                <ArticleCoverArt variant={selectedArticle.artVariant} />
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="absolute top-4 right-4 size-9 rounded-full bg-white/90 hover:bg-white text-[#111536] flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-105"
                >
                  <X className="size-4.5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-[#555c78]">
                  <span className="rounded-full bg-[#eef2ff] text-[#3b46ff] px-2.5 py-0.5 font-semibold">
                    {selectedArticle.category}
                  </span>
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <h3
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  className="mt-3 text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] leading-[1.2] text-[#111536]"
                >
                  {selectedArticle.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#454b66] leading-relaxed">
                  {selectedArticle.excerpt}
                </p>

                <div className="mt-5 pt-5 border-t border-[#ebeff9] space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#555c78]">
                    Key Engineering Takeaways
                  </div>
                  <ul className="space-y-2">
                    {selectedArticle.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#1e2444]"
                      >
                        <span className="mt-1.5 size-1.5 rounded-full bg-[#3b46ff] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedArticle(null)}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white h-[46px] pl-5 pr-1.5 text-[13.5px] font-medium shadow-[0_12px_26px_-6px_rgba(59,70,255,0.45)] transition-all"
                  >
                    <span>Discuss Your Project</span>
                    <span className="size-8 rounded-full bg-white text-[#111536] flex items-center justify-center">
                      <ArrowUpRight className="size-4" strokeWidth={2.2} />
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="text-sm font-medium text-[#555c78] hover:text-[#111536] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
