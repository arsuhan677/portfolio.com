"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FlutedGlassOverlay } from "../shared/FlutedGlassOverlay";

function FloatingBell3D() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.85, y: 18 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
        rotate: [-16, -11, -16],
      }}
      transition={{
        opacity: { duration: 0.7, delay: 0.25 },
        scale: { duration: 0.7, delay: 0.25 },
        y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
      className="hidden md:block absolute right-8 lg:right-[10%] xl:right-[11%] top-[64%] lg:top-[63%] -translate-y-1/2 z-20 pointer-events-none select-none"
    >
      <div className="relative w-[104px] h-[114px] lg:w-[122px] lg:h-[132px] xl:w-[132px] xl:h-[144px] drop-shadow-[0_26px_32px_rgba(38,32,126,0.38)]">
        <svg viewBox="0 0 124 136" fill="none" className="w-full h-full overflow-visible">
          <defs>
            {/* Top Warm Gold-Peach Ring Gradient */}
            <linearGradient id="bellRingGrad" x1="40" y1="6" x2="78" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE6BE" />
              <stop offset="50%" stopColor="#FFAE70" />
              <stop offset="100%" stopColor="#E67060" />
            </linearGradient>

            {/* Primary Iridescent Bell Shell Gradient */}
            <linearGradient id="bellBodyGrad" x1="20" y1="22" x2="100" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD28E" />
              <stop offset="28%" stopColor="#FF6AA9" />
              <stop offset="58%" stopColor="#7A5CFF" />
              <stop offset="100%" stopColor="#1B56FF" />
            </linearGradient>

            {/* Left Soft Warm-Coral Specular Clay Bounce */}
            <radialGradient id="bellSpecularGrad" cx="32%" cy="32%" r="58%">
              <stop offset="0%" stopColor="#FFF5E8" stopOpacity="0.68" />
              <stop offset="45%" stopColor="#FFB8DA" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Underside Flared Rim Gradient */}
            <linearGradient id="bellRimGrad" x1="12" y1="88" x2="112" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF7BB6" />
              <stop offset="45%" stopColor="#6D63FF" />
              <stop offset="100%" stopColor="#1E60FF" />
            </linearGradient>

            {/* Glossy Pearl Clapper Sphere Gradient */}
            <radialGradient id="clapperGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F2F3FF" />
              <stop offset="100%" stopColor="#B8C5FF" />
            </radialGradient>

            {/* Notification Dot Gradient */}
            <radialGradient id="dotGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F6F4FF" />
              <stop offset="100%" stopColor="#D6CFFF" />
            </radialGradient>
          </defs>

          {/* White Pearl Clapper Sphere under the bell */}
          <circle cx="62" cy="103" r="16" fill="url(#clapperGrad)" />
          <ellipse cx="62" cy="96" rx="12" ry="4.5" fill="#1D278C" fillOpacity="0.22" />

          {/* Top Gold Loop */}
          <path
            d="M52 27 C52 13, 72 13, 72 27"
            stroke="url(#bellRingGrad)"
            strokeWidth="8.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Main 3D Bell Dome */}
          <path
            d="M62 22 C40 22, 27 38, 25 59 C23.5 74, 15.5 82, 11.5 87 C8.5 91.5, 13 99, 22 100 L102 100 C111 99, 115.5 91.5, 112.5 87 C108.5 82, 100.5 74, 99 59 C97 38, 84 22, 62 22 Z"
            fill="url(#bellBodyGrad)"
          />

          {/* Bell Soft Bottom Rim Highlight */}
          <path
            d="M13 90 C32 98, 92 98, 111 90 C113 94.5, 108 99.5, 100 100.5 L24 100.5 C16 99.5, 11 94.5, 13 90 Z"
            fill="url(#bellRimGrad)"
            opacity="0.78"
          />

          {/* Specular Clay Glow Overlay */}
          <path
            d="M62 22 C40 22, 27 38, 25 59 C23.5 74, 15.5 82, 11.5 87 C8.5 91.5, 13 99, 22 100 L102 100 C111 99, 115.5 91.5, 112.5 87 C108.5 82, 100.5 74, 99 59 C97 38, 84 22, 62 22 Z"
            fill="url(#bellSpecularGrad)"
          />

          {/* Glossy Reflection Crescent on Left Curve */}
          <path
            d="M36 43 C31.5 54, 30.5 66, 27.5 76"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeOpacity="0.48"
          />

          {/* Floating White Sphere Badge (Top Right) */}
          <circle cx="85" cy="23" r="7.5" fill="url(#dotGrad)" />
        </svg>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background min-h-[560px] sm:min-h-[650px] lg:min-h-[720px] xl:min-h-[760px] pt-36 sm:pt-42 lg:pt-48 pb-16 sm:pb-24 lg:pb-28 flex flex-col justify-center">
      {/* ======================================================== */}
      {/* Layered Atmospheric Hero Gradients (Exact Reference Match) */}
      {/* ======================================================== */}
      {/* 1. Silky Airbrushed Navy -> Cobalt -> Lavender Transition into Next Section */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #0b1038 0%, #10164a 18%, #1c2473 35%, #2e36a6 49%, #4e4ce4 62%, #7470f7 74%, #a8a4fe 86%, #d9d6ff 94%, #eeedff 100%)",
        }}
      />

      {/* 2. Organic Diagonal Lavender-Mist Uplift (Lower Left rising smoothly) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 72% 56% at 14% 80%, rgba(232, 230, 255, 0.78) 0%, rgba(168, 163, 255, 0.34) 48%, transparent 78%)",
        }}
      />

      {/* 3. Breathing Electric Cobalt Illumination Sweep on Middle Sides & Right */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.88, 1, 0.88],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 56% 52% at 94% 55%, rgba(50, 56, 242, 0.68) 0%, transparent 74%), radial-gradient(ellipse 48% 45% at 4% 48%, rgba(56, 54, 218, 0.44) 0%, transparent 72%)",
        }}
      />

      {/* 4. Dark Obsidian Corner Framing (Keeps Top-Center Indigo So Navbar Pill Pops) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 0% 0%, rgba(4, 6, 22, 0.78) 0%, transparent 72%), radial-gradient(ellipse 55% 48% at 100% 0%, rgba(4, 6, 22, 0.78) 0%, transparent 72%)",
        }}
      />

      {/* 5. Full-Hero Architectural Fluted Frosted-Glass Texture */}
      <FlutedGlassOverlay variant="hero" />

      {/* 6. Seamless Edge Feather into #eeedff for Next Section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-14 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, transparent 0%, #eeedff 100%)",
        }}
      />

      {/* Floating 3D Glossy Bell Illustration (Desktop) */}
      <FloatingBell3D />

      {/* ======================================================== */}
      {/* Centered Hero Typography & Actions */}
      {/* ======================================================== */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 text-center">
        {/* Large Bold Sans + Italic Serif Contrast Headline With Clipped Stagger Reveal */}
        <h1
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
          className="font-semibold text-white tracking-[-0.045em] text-[38px] min-[390px]:text-[42px] sm:text-[62px] md:text-[72px] lg:text-[82px] xl:text-[88px] leading-[1.01] sm:leading-[0.98]"
        >
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {/* We Build Digital. You Grow Beyond. */}
              We Build Digital
            </motion.span>
          </span>
          <span className="block overflow-hidden mt-1">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              <span className="font-serif italic font-normal tracking-[-0.025em] text-[1.08em] pr-1 sm:pr-1.5">
                You Grow
              </span>
              <span>Beyond</span>
            </motion.span>
          </span>
        </h1>

        {/* Concise Supporting Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-5 text-[13.5px] sm:text-[14px] text-white/90 max-w-[300px] sm:max-w-lg mx-auto leading-[1.55] font-normal"
        >
          We create powerful digital experiences that move your business forward.
        </motion.p>

        {/* Action Buttons Group */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 sm:mt-11 relative inline-flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7"
        >
          {/* Curved White Hand-Drawn Arrow With Animated Stroke Draw-In */}
          <svg
            aria-hidden="true"
            className="hidden sm:block absolute -left-24 lg:-left-26 top-3 w-[74px] h-[56px] pointer-events-none select-none overflow-visible"
            viewBox="0 0 76 58"
            fill="none"
          >
            <defs>
              <linearGradient id="curvedArrowGrad" x1="4" y1="54" x2="68" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 6 54 C 14 28, 36 18, 66 19"
              stroke="url(#curvedArrowGrad)"
              strokeWidth="1.75"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.45, ease: "easeOut" }}
            />
            <motion.path
              d="M 59 12 L 68 19 L 59 26"
              stroke="#FFFFFF"
              strokeOpacity="0.95"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 1.05, ease: "easeOut" }}
            />
          </svg>

          {/* Primary Pill CTA ("Let's Contact") — Tall Tactile Capsule */}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 rounded-full bg-white text-[#101336] h-[58px] sm:h-[62px] pl-7 pr-2.5 text-[14.5px] sm:text-[15px] font-medium shadow-[0_16px_38px_-6px_rgba(14,18,62,0.34)] hover:bg-white/95 hover:shadow-[0_20px_44px_-6px_rgba(14,18,62,0.44)] active:scale-[0.98] transition-all duration-200"
          >
            <span>Let&apos;s Contact</span>
            <span className="size-10 sm:size-11 rounded-full bg-[#101336] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight
                className="size-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </span>
          </Link>

          {/* Secondary Action Link ("Book a call ↗") */}
          <a
            href="https://wa.me/8801791091160"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[14.5px] sm:text-[15px] font-medium text-white hover:text-white/85 transition-colors drop-shadow-[0_1px_10px_rgba(18,22,74,0.28)]"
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
