"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const growthSteps = [
  {
    title: "Start Your Digital Journey With Confidence",
    orbGradient:
      "radial-gradient(circle at 30% 25%, #ffffff 0%, #dbe2ff 48%, #9fb0ff 100%)",
    icon: "star" as const,
  },
  {
    title: "Connect For A Strategy Call That Sets Direction",
    orbGradient:
      "radial-gradient(circle at 30% 25%, #ffffff 0%, #ffe3d3 48%, #ffae8a 100%)",
    icon: "mail" as const,
  },
  {
    title: "Receive A Tailored Plan Built For Your Success",
    orbGradient:
      "radial-gradient(circle at 30% 25%, #ffffff 0%, #efd6ff 48%, #c07cff 100%)",
    icon: "spark" as const,
  },
  {
    title: "Launch & Scale With Senior Engineering Velocity",
    orbGradient:
      "radial-gradient(circle at 30% 25%, #ffffff 0%, #d4eeff 48%, #7fc4ff 100%)",
    icon: "check" as const,
  },
];

function StepOrbIcon({ type }: { type: "star" | "mail" | "spark" | "check" }) {
  if (type === "star") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="size-4 text-white">
        <path
          d="M10 3.5V16.5M3.5 10H16.5M5.4 5.4L14.6 14.6M14.6 5.4L5.4 14.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "mail") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="size-4 text-white">
        <rect
          x="3.5"
          y="5.5"
          width="13"
          height="9"
          rx="2.2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M4.5 6.5L10 10.8L15.5 6.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "spark") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="size-4 text-white">
        <path
          d="M10 3L11.6 8.4L17 10L11.6 11.6L10 17L8.4 11.6L3 10L8.4 8.4L10 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" fill="none" className="size-4 text-white">
      <path
        d="M5.5 10.5L8.5 13.5L14.5 6.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlossyBolt3D() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.9, y: 14 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      animate={{
        y: [0, -8, 0],
        rotate: [-2, 1.5, -2],
      }}
      transition={{
        opacity: { duration: 0.6 },
        scale: { duration: 0.6 },
        y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
      className="relative w-[170px] h-[240px] sm:w-[210px] sm:h-[290px] lg:w-[230px] lg:h-[320px] select-none pointer-events-none drop-shadow-[0_28px_36px_rgba(44,48,164,0.28)]"
    >
      <svg viewBox="0 0 220 300" fill="none" className="w-full h-full overflow-visible">
        <defs>
          {/* Extruded Left 3D Depth Wall Gradient */}
          <linearGradient id="boltSideGrad" x1="40" y1="30" x2="120" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6927E" />
            <stop offset="45%" stopColor="#9439DF" />
            <stop offset="100%" stopColor="#1B28C8" />
          </linearGradient>

          {/* Main Glossy Front Face Gradient */}
          <linearGradient id="boltFaceGrad" x1="50" y1="25" x2="165" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFC7A4" />
            <stop offset="28%" stopColor="#FF72AF" />
            <stop offset="58%" stopColor="#954EFF" />
            <stop offset="100%" stopColor="#2846FF" />
          </linearGradient>

          {/* Top Left Clay Specular Shine */}
          <radialGradient id="boltSpecGrad" cx="35%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#FFF5E8" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#FFB0D4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 3D Extruded Back/Side Thickness */}
        <path
          d="M52 24 L118 46 L112 114 L168 122 L114 276 L98 271 L98 164 L44 150 Z"
          fill="url(#boltSideGrad)"
        />

        {/* Smooth Rounded Front 3D Lightning Bolt Face */}
        <path
          d="M66 28 C66 23, 71 21, 76 23 L134 45 C138 46.5, 140 50.5, 139.5 55 L133 113 L180 121 C185.5 122, 188 127.5, 186 132.5 L120 272 C117.5 277.5, 109.5 276, 109.5 270 L110 163 L62 150 C57 148.5, 54 144, 54.5 138.5 L66 28 Z"
          fill="url(#boltFaceGrad)"
        />

        {/* Specular Warm Clay Lighting Overlay */}
        <path
          d="M66 28 C66 23, 71 21, 76 23 L134 45 C138 46.5, 140 50.5, 139.5 55 L133 113 L180 121 C185.5 122, 188 127.5, 186 132.5 L120 272 C117.5 277.5, 109.5 276, 109.5 270 L110 163 L62 150 C57 148.5, 54 144, 54.5 138.5 L66 28 Z"
          fill="url(#boltSpecGrad)"
        />

        {/* Soft Specular Rim Streak */}
        <path
          d="M77 44 L68 134"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
      </svg>
    </motion.div>
  );
}

export default function GrowthSteps() {
  return (
    <section className="relative w-full py-12 sm:py-20 bg-background overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 xl:gap-20 items-center">
          {/* LEFT: Pastel Sky-Lavender Square Visual Card + 3D Lightning + Rating Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#dce4ff]/90 aspect-[1/0.92] sm:aspect-[1/0.88] lg:aspect-[1/0.9] flex items-center justify-center p-6 sm:p-10 shadow-[0_16px_46px_-22px_rgba(62,84,225,0.16)]"
            style={{
              background:
                "linear-gradient(142deg, #98afff 0%, #c0d0ff 48%, #e5ebff 100%)",
            }}
          >
            {/* Soft White Mist Glow Lower Left */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 75% 70% at 15% 88%, rgba(255,255,255,0.65) 0%, transparent 72%)",
              }}
            />

            {/* 3D Glossy Floating Lightning Bolt */}
            <div className="relative z-10 flex items-center justify-center -mt-4">
              <GlossyBolt3D />
            </div>

            {/* Floating "4.9 Rated agency" Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="absolute bottom-6 right-5 sm:bottom-10 sm:right-10 lg:bottom-12 lg:right-12 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_20px_40px_-10px_rgba(32,48,140,0.18)] flex items-center gap-3"
            >
              <div className="size-8 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#e2e6ff_65%,#c3cbff_100%)] border border-white flex items-center justify-center text-[#9ba8f8] shrink-0">
                <svg viewBox="0 0 20 20" fill="none" className="size-4">
                  <path
                    d="M10 3.5V16.5M3.5 10H16.5M5.4 5.4L14.6 14.6M14.6 5.4L5.4 14.6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex items-baseline gap-1.5 pr-1">
                <span className="text-[14px] sm:text-[15px] font-bold tracking-tight text-[#111536] tabular-nums">
                  4.9
                </span>
                <span className="font-serif italic text-[15px] sm:text-[16.5px] text-[#262c4a]">
                  Rated agency
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Split-Font Heading + 4 Interactive Pastel-Orb Steps + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            {/* Split-Font Headline Matching Hero Typography */}
            <h2
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="text-[30px] sm:text-[38px] md:text-[42px] lg:text-[46px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#111536]"
            >
              <span className="block">
                <span>Digital Growth in </span>
                <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em]">
                  quick 4
                </span>
              </span>
              <span className="block mt-0.5">
                <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em] pr-2">
                  Simple
                </span>
                <span>Steps</span>
              </span>
            </h2>

            {/* 4 Step Pill Cards With Staggered Slide-In */}
            <div className="w-full mt-7 sm:mt-8 flex flex-col gap-3">
              {growthSteps.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group w-full rounded-xl bg-[#f4f5fa] hover:bg-[#edf0fb] border border-[#eceef7] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center gap-3.5 transition-all duration-200 hover:translate-x-1.5"
                >
                  <div
                    className="size-8.5 sm:size-9 rounded-full shrink-0 flex items-center justify-center border border-white/80 shadow-[0_6px_14px_rgba(88,104,220,0.16)] transition-transform duration-200 group-hover:scale-110"
                    style={{ background: step.orbGradient }}
                  >
                    <StepOrbIcon type={step.icon} />
                  </div>
                  <span className="text-[13.5px] sm:text-[14.5px] font-medium text-[#161a36] leading-snug">
                    {step.title}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Bottom Cobalt CTA Pill Button ("Send Inquiry ↗") */}
            <div className="mt-7 sm:mt-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white h-[48px] sm:h-[50px] pl-5 pr-1.5 text-[13.5px] font-medium shadow-[0_14px_30px_-6px_rgba(59,70,255,0.45)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Send Inquiry</span>
                <span className="size-8.5 sm:size-9 rounded-full bg-white text-[#111536] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.2}
                  />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
