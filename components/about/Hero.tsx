"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FlutedGlassOverlay } from "../shared/FlutedGlassOverlay";

export default function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden bg-background min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] pt-36 sm:pt-42 lg:pt-48 pb-20 sm:pb-24 lg:pb-28 flex flex-col justify-center">
      {/* ======================================================== */}
      {/* Layered Atmospheric Hero Gradients (Matches Home Hero) */}
      {/* ======================================================== */}
      {/* 1. Silky Deep Navy -> Electric Cobalt -> Lavender -> Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #0b1038 0%, #10164a 18%, #1c2473 36%, #2e36a6 51%, #5250e6 66%, #8d8afd 82%, #d4d1ff 93%, var(--background) 100%)",
        }}
      />

      {/* 2. Organic Diagonal Lavender-Mist Uplift (Lower Left & Right) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 8% 82%, rgba(235, 233, 255, 0.78) 0%, rgba(172, 168, 255, 0.34) 48%, transparent 78%), radial-gradient(ellipse 64% 58% at 92% 74%, rgba(218, 214, 255, 0.56) 0%, transparent 74%)",
        }}
      />

      {/* 3. Cobalt Illumination Accent on Sides */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 92% 46%, rgba(56, 60, 240, 0.58) 0%, transparent 72%), radial-gradient(ellipse 48% 45% at 6% 48%, rgba(58, 56, 220, 0.44) 0%, transparent 70%)",
        }}
      />

      {/* 4. Dark Obsidian Corner Framing Behind Floating Navbar Pill */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 0% 0%, rgba(4, 6, 22, 0.78) 0%, transparent 72%), radial-gradient(ellipse 55% 48% at 100% 0%, rgba(4, 6, 22, 0.78) 0%, transparent 72%)",
        }}
      />

      {/* 5. Subtle Architectural Fluted Frosted-Glass Texture */}
      <FlutedGlassOverlay variant="hero" />

      {/* Centered Editorial Typography & Actions */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
          className="font-semibold text-white tracking-[-0.045em] text-[38px] min-[390px]:text-[42px] sm:text-[60px] md:text-[70px] lg:text-[80px] xl:text-[84px] leading-[1.01] sm:leading-[0.98]"
        >
          <span className="block">
            <span>We are </span>
            <span className="font-serif italic font-normal tracking-[-0.025em] text-[1.08em]">
              super
            </span>
          </span>
          <span className="block mt-1">
            <span className="font-serif italic font-normal tracking-[-0.025em] text-[1.08em] pr-2 sm:pr-2.5">
              growth
            </span>
            <span>Team</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="mt-4 sm:mt-5 text-[13.5px] sm:text-[14.5px] text-white/90 max-w-[310px] sm:max-w-lg mx-auto leading-[1.55] font-normal"
        >
          Every project here is designed to deliver impact—not just impressions.
        </motion.p>

        {/* Action Buttons Group */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 rounded-full bg-white text-[#101336] h-[54px] sm:h-[58px] pl-6 pr-2 text-[14px] sm:text-[14.5px] font-medium shadow-[0_16px_38px_-6px_rgba(14,18,62,0.34)] hover:bg-white/95 hover:shadow-[0_20px_44px_-6px_rgba(14,18,62,0.44)] active:scale-[0.98] transition-all duration-200"
          >
            <span>Let&apos;s Contact</span>
            <span className="size-9.5 sm:size-10 rounded-full bg-[#101336] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight
                className="size-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </span>
          </Link>

          <a
            href="https://wa.me/8801791091160"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[14px] sm:text-[14.5px] font-medium text-white hover:text-white/85 transition-colors drop-shadow-[0_1px_10px_rgba(18,22,74,0.28)]"
          >
            <span>Book a call</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
