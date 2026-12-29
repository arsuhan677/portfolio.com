"use client";

import { Project } from "@/data/Project";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect } from "react";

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

export default function PortfolioModal({
  open,
  onClose,
}: {
  open: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center p-4 sm:p-6 bg-[#070a23]/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white border border-[#e3e8fc] rounded-3xl overflow-hidden shadow-[0_28px_70px_-14px_rgba(12,16,52,0.38)] text-left"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 h-9 w-9 grid place-items-center rounded-full bg-white/90 hover:bg-white border border-[#e3e8fc] text-[#111536] shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div
              className="aspect-[16/9] relative overflow-hidden"
              style={{ background: getGradientStyle(open.gradient) }}
            >
              {open.image_url && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={open.image_url}
                  alt={open.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
            </div>
            <div className="p-6 sm:p-8">
              <div className="text-xs text-[#3b46ff] font-semibold uppercase tracking-wider">
                {open.category} {open.client ? `· ${open.client}` : ""}
              </div>
              <h3
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
                className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111536]"
              >
                {open.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#454b66] leading-relaxed">
                {open.summary}
              </p>
              {open.result && (
                <div className="mt-5 rounded-2xl bg-[#eef2ff] border border-[#dce4ff] p-4">
                  <div className="text-xs font-medium text-[#5c6380]">Outcome</div>
                  <div className="text-lg font-semibold text-[#3b46ff] mt-0.5">
                    {open.result}
                  </div>
                </div>
              )}
              {open.tags && open.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {open.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[#f0f3ff] border border-[#e3e8fc] text-[#454b66]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {open.link && open.link !== "#" && (
                <div className="mt-6 pt-5 border-t border-[#eceff9]">
                  <a
                    href={open.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white h-[44px] pl-5 pr-1.5 text-sm font-medium shadow-[0_10px_24px_-6px_rgba(59,70,255,0.45)] transition-all"
                  >
                    <span>Visit Live Project</span>
                    <span className="size-7.5 rounded-full bg-white text-[#111536] flex items-center justify-center">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
