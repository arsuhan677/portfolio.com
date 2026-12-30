"use client";

import { Project, projects as fallbackProjects } from "@/data/Project";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import PortfolioModal from "./PortfolioModal";

function getGradientStyle(gradient: string) {
  const fallback = "linear-gradient(135deg, #1b2248, #3b46ff)";
  if (!gradient) return fallback;

  if (gradient.startsWith("from-[")) {
    const colors = gradient
      .match(/\[(.*?)\]/g)
      ?.map((c) => c.slice(1, -1).replace(/_/g, " "));
    if (colors && colors.length >= 2) {
      return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
    }
  }

  if (
    !gradient.includes("gradient") &&
    !gradient.includes("#") &&
    !gradient.includes("rgb") &&
    !gradient.includes("hsl") &&
    !gradient.includes("oklch")
  ) {
    return fallback;
  }

  return gradient;
}

// Asymmetric editorial 12-column rhythm matching the screenshot:
// Row 1: Wide (7) + Compact (5)
// Row 2: Compact (5) + Wide (7)
// Row 3: Standalone Feature Left (8)
function getEditorialSpanClass(index: number): string {
  const slot = index % 5;
  if (slot === 0) return "md:col-start-1 md:col-span-7";
  if (slot === 1) return "md:col-span-5";
  if (slot === 2) return "md:col-start-1 md:col-span-5";
  if (slot === 3) return "md:col-span-7";
  return "md:col-start-1 md:col-span-8";
}

export default function PortfolioCatalog({
  projects,
  categories,
}: {
  projects: Project[];
  categories: { name: string }[];
}) {
  const [active, setActive] = useState<string>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const displayProjects =
    projects && projects.length > 0 ? projects : fallbackProjects.slice(0, 5);

  const derivedCategories =
    categories && categories.length > 0
      ? categories.map((c) => c.name)
      : Array.from(new Set(displayProjects.map((p) => p.category).filter(Boolean)));

  const categoryNames = ["All", ...derivedCategories];

  const filtered =
    active === "All"
      ? displayProjects
      : displayProjects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative w-full py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Clean Minimal Filter Pills (Shown if more than 1 category exists) */}
        {categoryNames.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12">
            {categoryNames.map((category) => {
              const isSelected = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#3b46ff] text-white shadow-[0_8px_20px_-6px_rgba(59,70,255,0.45)]"
                      : "bg-[#f0f3ff] text-[#454b66] hover:bg-[#e5ebff] hover:text-[#111536]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Editorial Asymmetric Case-Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-5 sm:gap-x-6 gap-y-10 sm:gap-y-12 items-start">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const key = project.slug || project.id || String(index);
              const spanClass = getEditorialSpanClass(index);
              const hasExternalLink = Boolean(
                project.link && project.link !== "#"
              );
              const caption = project.summary
                ? `${project.title} — ${project.summary}`
                : project.title;

              const CardBody = (
                <article className="group flex flex-col w-full text-left">
                  {/* Rounded Project Visual Frame (Uniform Height Across Row) */}
                  <div
                    className="relative w-full h-[250px] sm:h-[330px] lg:h-[380px] xl:h-[410px] overflow-hidden rounded-[20px] sm:rounded-[24px] shadow-[0_14px_38px_-16px_rgba(16,20,54,0.12)]"
                    style={{ background: getGradientStyle(project.gradient) }}
                  >
                    {project.image_url ? (
                      <Image
                        src={project.image_url}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      /* Clean Editorial Architectural Artwork Fallback When No Image URL Is Present */
                      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 text-white">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-medium border border-white/20">
                            {project.category || "Case Study"}
                          </span>
                          {project.result && (
                            <span className="text-xs font-medium text-white/85 truncate">
                              {project.result}
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="text-2xl sm:text-3xl font-semibold tracking-tight">
                            {project.title}
                          </div>
                          {project.tags && project.tags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {project.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-black/20 backdrop-blur-sm px-2.5 py-0.5 text-[11px] text-white/90"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Clean Caption + Hover Blue Highlight + Diagonal Arrow & Underline */}
                  <div className="mt-4 sm:mt-5 pb-3.5 sm:pb-4 border-b border-[#e5e7f2] group-hover:border-[#3b46ff] transition-colors duration-200 flex items-end justify-between gap-4">
                    <h2
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                      className="text-[17px] sm:text-[20px] lg:text-[22px] font-medium tracking-[-0.025em] leading-[1.28] text-[#111536] group-hover:text-[#3b46ff] transition-colors duration-200 line-clamp-2"
                    >
                      {caption}
                    </h2>

                    <ArrowUpRight
                      className="size-4.5 sm:size-5 shrink-0 text-[#9aa0bc] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-[#3b46ff] transition-all duration-200"
                      strokeWidth={1.9}
                    />
                  </div>
                </article>
              );

              if (hasExternalLink) {
                return (
                  <motion.a
                    key={key}
                    layout
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                    className={`block cursor-pointer ${spanClass}`}
                  >
                    {CardBody}
                  </motion.a>
                );
              }

              return (
                <motion.button
                  key={key}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                  onClick={() => setOpen(project)}
                  className={`block w-full cursor-pointer focus:outline-none ${spanClass}`}
                >
                  {CardBody}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <PortfolioModal open={open} onClose={() => setOpen(null)} />
    </section>
  );
}
