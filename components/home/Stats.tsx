"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import Link from "next/link";

const partnerBrands = [
  {
    name: "Nexora",
    render: () => (
      <div className="flex items-center gap-2.5 text-[#3844ff]">
        <svg viewBox="0 0 28 28" fill="none" className="size-6 shrink-0">
          <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M6.5 11.5C9.5 9.5 13 13 16 11C19 9 21 10.5 22.5 12.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M5.5 16.5C8.5 14.5 12 18 15 16C18 14 20.5 15.5 22 17"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-[17px] font-bold tracking-[-0.03em] lowercase">
          nexora
        </span>
      </div>
    ),
  },
  {
    name: "Veloce",
    render: () => (
      <div className="flex items-center gap-2.5 text-[#3844ff]">
        <svg viewBox="0 0 28 28" fill="none" className="size-6 shrink-0">
          <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M14 3V7.5M14 20.5V25M3 14H7.5M20.5 14H25M6.2 6.2L9.4 9.4M18.6 18.6L21.8 21.8M21.8 6.2L18.6 9.4M9.4 18.6L6.2 21.8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-[17px] font-semibold tracking-[-0.02em]">
          Veloce
        </span>
      </div>
    ),
  },
  {
    name: "Kinetik",
    render: () => (
      <div className="flex items-center gap-2.5 text-[#3844ff]">
        <svg viewBox="0 0 28 28" fill="none" className="size-6 shrink-0">
          <path
            d="M14 3.5L22.5 7.5V14.5C22.5 19.5 18.8 23.4 14 25C9.2 23.4 5.5 19.5 5.5 14.5V7.5L14 3.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 12L14 9.5L17.5 12V16.5L14 19L10.5 16.5V12Z"
            fill="currentColor"
          />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-[14.5px] font-bold tracking-[0.06em] uppercase">
            KINETIK
          </span>
          <span className="text-[8px] font-semibold tracking-[0.18em] opacity-75 mt-0.5 text-right">
            ESTD. 2024
          </span>
        </div>
      </div>
    ),
  },
  {
    name: "Synq",
    render: () => (
      <div className="flex items-center gap-2 text-[#3844ff]">
        <svg viewBox="0 0 36 24" fill="none" className="h-5 w-auto shrink-0">
          <rect x="2" y="4" width="6" height="16" rx="1.5" transform="skewX(-16)" fill="currentColor" />
          <rect x="11" y="4" width="6" height="16" rx="1.5" transform="skewX(-16)" fill="currentColor" opacity="0.85" />
          <rect x="20" y="4" width="6" height="16" rx="1.5" transform="skewX(-16)" fill="currentColor" opacity="0.65" />
        </svg>
        <span className="text-[18px] font-extrabold italic tracking-[-0.04em] uppercase">
          SYNQ
        </span>
      </div>
    ),
  },
  {
    name: "Cloudify",
    render: () => (
      <div className="flex items-center gap-2 text-[#3844ff]">
        <svg viewBox="0 0 28 28" fill="none" className="size-6 shrink-0">
          <path
            d="M7 22V6.5C7 6.5 10.5 5 14 7C17.5 9 21 7 21 7V15.5C21 15.5 17.5 17.5 14 15.5C10.5 13.5 7 15 7 15"
            fill="currentColor"
            fillOpacity="0.9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[18px] font-normal tracking-[-0.03em]">
          Cloudify
        </span>
      </div>
    ),
  },
  {
    name: "PulseLab",
    render: () => (
      <div className="flex items-center gap-2 text-[#3844ff]">
        <svg viewBox="0 0 28 28" fill="none" className="size-6 shrink-0">
          <path
            d="M14 4L23 9.2V19.6L14 24.8L5 19.6V9.2L14 4Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14.4" r="3.2" fill="currentColor" />
        </svg>
        <span className="text-[17px] font-semibold tracking-[-0.025em]">
          PulseLab
        </span>
      </div>
    ),
  },
];

export default function Stats() {
  return (
    <section
      className="relative w-full overflow-hidden pb-14 sm:pb-20"
      style={{
        background:
          "linear-gradient(180deg, #eeedff 0%, #f7f7ff 78px, var(--background) 150px)",
      }}
    >
      {/* ======================================================== */}
      {/* 1. Trust Statement + Auto-Sliding Brand Marquee */}
      {/* ======================================================== */}
      <div className="w-full pt-2 sm:pt-4 pb-8 sm:pb-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-[12.5px] sm:text-[13.5px] font-medium text-[#1b2040] px-5"
        >
          Be part of the 100+ businesses transforming their digital presence.
        </motion.p>

        {/* Infinite Auto-Sliding Logos Track */}
        <div
          className="relative mt-6 sm:mt-8 w-full overflow-hidden py-3.5 bg-white/65"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div className="flex w-max animate-[brand-marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                aria-hidden={loopIndex === 1}
                className="flex shrink-0 items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20"
              >
                {partnerBrands.map((brand) => (
                  <div
                    key={`${loopIndex}-${brand.name}`}
                    className="opacity-90 hover:opacity-100 transition-opacity duration-200 select-none"
                  >
                    {brand.render()}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. Two Asymmetric Bento Feature Cards (Exact Reference Grid) */}
      {/* ======================================================== */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 mt-4 sm:mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.56fr_1fr] gap-5 sm:gap-6 items-stretch">
          {/* LEFT LARGE CARD: Revenue Growth + Primary Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#dce4ff]/90 px-5 sm:px-10 lg:px-12 pt-8 sm:pt-11 pb-9 sm:pb-12 flex flex-col items-center text-center shadow-[0_14px_42px_-20px_rgba(62,84,225,0.14)]"
            style={{
              background:
                "linear-gradient(138deg, #e8eeff 0%, #ccd9ff 52%, #b8ccff 100%)",
            }}
          >
            {/* Soft Bottom-Left Luminous White Uplift */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 85% 75% at 15% 88%, rgba(255,255,255,0.92) 0%, rgba(246,248,255,0.72) 44%, transparent 76%)",
              }}
            />

            {/* Floating "Revenue Growth 99%" Widget Card */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[460px] mb-8 sm:mb-9"
            >
              {/* Subtle Back Layer Peeking Top */}
              <div
                aria-hidden="true"
                className="mx-6 h-4 rounded-t-2xl bg-white/40 border-t border-x border-white/60 -mb-1.5"
              />

              {/* Main Frosted White Card */}
              <div className="relative rounded-2xl bg-gradient-to-b from-white via-white/95 to-white/45 backdrop-blur-md border border-white/85 px-6 pt-5 pb-7 text-left shadow-[0_18px_45px_-16px_rgba(64,84,195,0.15)]">
                <span className="block text-[11px] sm:text-[11.5px] font-medium text-[#3b425c]">
                  Revenue Growth
                </span>

                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[#0e122b] leading-none tabular-nums">
                    99
                  </span>
                  <span className="text-[14px] sm:text-[15px] font-medium text-[#4e5673]">
                    %
                  </span>
                </div>

                {/* Animated Chart Skeleton Bars */}
                <div className="mt-5 space-y-2.5">
                  <div className="h-2.5 w-full rounded-full bg-[#eef2fc] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#cfd9ff] via-[#e4eafe] to-[#f3f6fd]"
                    />
                  </div>
                  <div className="h-2.5 w-[48%] rounded-full bg-[#eef2fc] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#d8e1ff] to-[#f5f7fe]"
                    />
                  </div>
                </div>

                {/* Floating Royal-Indigo Growth Badge Overlapping Bottom-Right */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-2 sm:-right-4 -bottom-4 size-12 sm:size-13 rounded-full bg-[radial-gradient(circle_at_30%_25%,#adb6ff_0%,#636bff_55%,#3b46ff_100%)] border-[3px] border-white/65 shadow-[0_14px_30px_-4px_rgba(59,70,255,0.48)] flex items-center justify-center text-white"
                >
                  <TrendingUp className="size-5 sm:size-5.5" strokeWidth={2.2} />
                </motion.div>
              </div>
            </motion.div>

            {/* Split-Font Headline Matching Hero Typography */}
            <h2
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="relative z-10 text-[28px] sm:text-[34px] md:text-[38px] lg:text-[40px] font-semibold tracking-[-0.04em] leading-[1.06]"
            >
              <span className="block text-[#3b46ff]">Choose SoftZeniq</span>
              <span className="block mt-0.5">
                <span className="text-[#3b46ff]">Agency </span>
                <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em] text-[#0e122b]">
                  for Digital Growth
                </span>
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="relative z-10 mt-3.5 text-[13px] sm:text-[14px] text-[#454b66] max-w-[340px] sm:max-w-[420px] mx-auto leading-[1.55]">
              We go beyond traditional agencies. We deliver value with
              custom-engineered, data-driven software.
            </p>

            {/* CTA Buttons */}
            <div className="relative z-10 mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white h-[48px] sm:h-[50px] pl-5 pr-1.5 text-[13.5px] font-medium shadow-[0_14px_30px_-6px_rgba(59,70,255,0.46)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Let&apos;s Contact</span>
                <span className="size-8.5 sm:size-9 rounded-full bg-white text-[#0e122b] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.2}
                  />
                </span>
              </Link>

              <a
                href="https://wa.me/8801791091160"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0e122b] hover:text-[#3b46ff] transition-colors"
              >
                <span>Book a call</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>
          </motion.div>

          {/* RIGHT CARD: Who we are + Split-Font Engineering Squad */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#e3e8fc] bg-gradient-to-b from-[#edf1ff] via-[#f1f4ff] to-[#eef2ff] p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left"
          >
            {/* Top-Left Glowing Target Badge With Gentle Pulse */}
            <div className="relative size-10 sm:size-11">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.45, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full bg-[#b5c2ff]"
              />
              <div className="relative size-10 sm:size-11 rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#dbe2ff_52%,#b5c2ff_100%)] border border-white/85 shadow-[0_8px_20px_rgba(120,136,245,0.22),inset_0_1px_2px_rgba(255,255,255,0.9)] flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" fill="none" className="size-5">
                  <circle
                    cx="12"
                    cy="12"
                    r="7.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeOpacity="0.9"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="2.4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeOpacity="0.95"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Content Block */}
            <div className="mt-14 sm:mt-24 lg:mt-32">
              <span className="block text-[11.5px] font-medium text-[#3b425c] mb-2.5">
                Who we are
              </span>

              {/* Split-Font Heading Matching Hero Typography */}
              <h3
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
                className="text-[28px] sm:text-[32px] xl:text-[36px] font-semibold tracking-[-0.04em] leading-[1.06] text-[#0e122b]"
              >
                <span className="block">
                  <span>Become the </span>
                  <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em]">
                    B2B
                  </span>
                </span>
                <span className="block mt-0.5">
                  <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em] pr-1.5">
                    Software
                  </span>
                  <span className="text-[#3b46ff]">squad</span>
                </span>
              </h3>

              <p className="mt-3.5 text-[13px] sm:text-[14px] text-[#454b66] leading-[1.6]">
                We exist to fuel the growth of the world&apos;s most influential
                B2B brands. Our mission is to be the strategic tech powerhouse
                behind our clients&apos; success—transforming complex challenges
                into scalable software in today&apos;s fast-moving, tech-driven
                world.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
