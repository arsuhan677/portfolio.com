"use client";

import { Project, projects as fallbackProjects } from "@/data/Project";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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

export default function PortfolioCarousel({
  projects,
}: {
  projects: Project[];
}) {
  const items =
    projects && projects.length > 0 ? projects : fallbackProjects.slice(0, 6);

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [sectionHeight, setSectionHeight] = useState<number | null>(null);

  // Measure horizontal overflow against the visible track viewport (excluding scrollbar)
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const visibleWidth = viewportRef.current.clientWidth;
      const viewportHeight = window.innerHeight;
      const overflow = Math.max(0, trackWidth - visibleWidth);

      setMaxTranslateX(overflow);
      // Add vertical height proportional to horizontal scroll distance + slight dwell buffer
      setSectionHeight(
        overflow > 0 ? viewportHeight + overflow * 1.12 : null
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Gentle spring damping for silky smooth scroll-linked horizontal motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    mass: 0.25,
  });

  // Dwell briefly at start (0..0.06) and end (0.94..1) before unsticking cleanly
  const x = useTransform(
    smoothProgress,
    [0, 0.06, 0.94, 1],
    [0, 0, -maxTranslateX, -maxTranslateX]
  );

  const progressScale = useTransform(smoothProgress, [0.06, 0.94], [0.08, 1]);

  if (items.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      style={sectionHeight ? { height: `${sectionHeight}px` } : undefined}
      className="relative w-full bg-background"
    >
      {/* Sticky Viewport Frame */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-20 sm:pt-22 pb-5 sm:pb-6">
        {/* Centered Header Matching Reference ("We have built") */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 text-center mb-5 sm:mb-6"
        >
          <h2
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.06] text-[#111536]"
          >
            <span>We have </span>
            <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em]">
              built
            </span>
          </h2>

          <p className="mt-2.5 text-[12.5px] sm:text-[13.5px] text-[#454b66] max-w-[330px] sm:max-w-[420px] mx-auto leading-[1.55]">
            We go beyond traditional agencies. We deliver value with
            cutting-edge, data-driven software solutions.
          </p>
        </motion.div>

        {/* Container-Aligned Horizontal Scroll Window (Exact Same 1440px Width as Upper Sections) */}
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8">
          <div ref={viewportRef} className="w-full overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-start gap-5 sm:gap-6 lg:gap-7 will-change-transform"
            >
              {items.map((project, idx) => (
                <div
                  key={project.id || project.slug || idx}
                  className="w-[82vw] sm:w-[390px] md:w-[430px] lg:w-[460px] xl:w-[495px] shrink-0"
                >
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <ShowcaseCard project={project} />
                    </a>
                  ) : (
                    <Link href="/portfolio" className="block">
                      <ShowcaseCard project={project} />
                    </Link>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Subtle Scroll Progress Indicator & Action Link */}
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 mt-4 sm:mt-5 flex flex-col items-center gap-3">
          {maxTranslateX > 0 && (
            <div className="w-36 sm:w-48 h-1 rounded-full bg-[#e6eaf8] overflow-hidden">
              <motion.div
                style={{ scaleX: progressScale }}
                className="h-full w-full origin-left rounded-full bg-[#3b46ff]"
              />
            </div>
          )}

          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-1.5 text-[13px] sm:text-[13.5px] font-medium text-[#454b66] hover:text-[#3b46ff] transition-colors"
          >
            <span>Explore all projects</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({ project }: { project: Project }) {
  const caption = project.summary
    ? `${project.title} — ${project.summary}`
    : project.title;

  return (
    <article className="group flex flex-col">
      {/* Taller Rounded Landscape Card Frame */}
      <div
        className="relative aspect-[4/3.1] sm:aspect-[4/2.9] w-full overflow-hidden rounded-[20px] sm:rounded-[24px] shadow-[0_14px_38px_-16px_rgba(16,20,54,0.12)]"
        style={{ background: getGradientStyle(project.gradient) }}
      >
        {project.image_url ? (
                      <Image
                        src={project.image_url}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 430px, 495px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
          /* Clean Architectural Fallback Artwork When No Image URL Is Present */
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-medium border border-white/20">
                {project.category || "Case Study"}
              </span>
              {project.result && (
                <span className="text-xs font-medium text-white/85">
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

      {/* Caption + Hover Blue Highlight + Diagonal Arrow & Underline Rule */}
      <div className="mt-3.5 sm:mt-4 pb-3 sm:pb-3.5 border-b border-[#e5e7f2] group-hover:border-[#3b46ff] transition-colors duration-200 flex items-end justify-between gap-4">
        <h3
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
          className="text-[16.5px] sm:text-[18.5px] lg:text-[20px] font-medium tracking-[-0.025em] leading-[1.3] text-[#111536] group-hover:text-[#3b46ff] transition-colors duration-200 line-clamp-2"
        >
          {caption}
        </h3>

        <ArrowUpRight
          className="size-4.5 sm:size-5 shrink-0 text-[#9aa0bc] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-[#3b46ff] transition-all duration-200"
          strokeWidth={1.9}
        />
      </div>
    </article>
  );
}
