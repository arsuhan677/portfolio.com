"use client";

import { motion } from "framer-motion";
import { useId } from "react";

const studioStats = [
  { value: "99%", label: "Client Satisfaction" },
  { value: "120+", label: "Projects Shipped" },
  { value: "40+", label: "Brands Served" },
];

function StudioCollaborationIllustration() {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
    >
      <defs>
        <linearGradient id={`wall-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8e0ef" />
          <stop offset="55%" stopColor="#e9edf6" />
          <stop offset="100%" stopColor="#cfd8eb" />
        </linearGradient>
        <linearGradient id={`floor-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9aa7c2" />
          <stop offset="100%" stopColor="#b8c2d8" />
        </linearGradient>
        <linearGradient id={`sofa-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2647d8" />
          <stop offset="100%" stopColor="#142b94" />
        </linearGradient>
        <linearGradient id={`screen-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#151b42" />
          <stop offset="100%" stopColor="#29389c" />
        </linearGradient>
      </defs>

      {/* Studio Room Wall & Perspective Floor */}
      <rect width="640" height="295" fill={`url(#wall-${uid})`} />
      <rect y="295" width="640" height="105" fill={`url(#floor-${uid})`} />

      {/* Warm Ceiling Sunbeams */}
      <polygon
        points="0,0 240,0 130,295 0,295"
        fill="#ffffff"
        fillOpacity="0.28"
      />
      <polygon
        points="420,0 640,0 640,295 510,295"
        fill="#ffffff"
        fillOpacity="0.18"
      />

      {/* Architecture Planning Whiteboard on Left */}
      <rect
        x="36"
        y="52"
        width="165"
        height="112"
        rx="8"
        fill="#ffffff"
        stroke="#c6d0e4"
        strokeWidth="2"
      />
      <rect x="52" y="70" width="48" height="26" rx="4" fill="#e8eeff" />
      <rect x="112" y="70" width="68" height="26" rx="4" fill="#dce5ff" />
      <path
        d="M54 114H178M54 128H154M54 142H132"
        stroke="#7b8bb2"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Large Wall Presentation Monitor on Right */}
      <rect
        x="342"
        y="38"
        width="246"
        height="146"
        rx="10"
        fill="#0d112b"
      />
      <rect
        x="350"
        y="46"
        width="230"
        height="130"
        rx="6"
        fill={`url(#screen-${uid})`}
      />
      {/* Dashboard Charts Inside Studio Screen */}
      <rect
        x="366"
        y="62"
        width="94"
        height="48"
        rx="5"
        fill="#3b46ff"
        fillOpacity="0.45"
      />
      <path
        d="M376 96L394 82L414 90L446 68"
        stroke="#7df9ff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="472"
        y="62"
        width="92"
        height="48"
        rx="5"
        fill="#ffffff"
        fillOpacity="0.12"
      />
      <circle cx="496" cy="86" r="14" stroke="#ff8cc2" strokeWidth="5" fill="none" />
      <rect
        x="366"
        y="122"
        width="198"
        height="38"
        rx="5"
        fill="#ffffff"
        fillOpacity="0.1"
      />
      <rect x="378" y="135" width="120" height="6" rx="3" fill="#ffffff" fillOpacity="0.65" />
      <rect x="378" y="147" width="84" height="5" rx="2.5" fill="#9fb0ff" fillOpacity="0.55" />

      {/* Minimalist Table & Seated / Presenting Engineering Team */}
      {/* Presenter Standing Left-Center */}
      <circle cx="268" cy="148" r="16" fill="#2c3556" />
      <path
        d="M240 198C240 176 252 166 268 166C284 166 296 176 296 198L298 282H238L240 198Z"
        fill="#f8faff"
      />
      {/* Arm gesturing toward presentation */}
      <path
        d="M290 176L338 158"
        stroke="#2c3556"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Seated Engineer on Left */}
      <circle cx="152" cy="196" r="14" fill="#1e2542" />
      <path
        d="M126 244C126 222 138 214 152 214C166 214 178 222 178 244L176 312H124L126 244Z"
        fill="#39436b"
      />

      {/* Seated Strategist on Right */}
      <circle cx="498" cy="194" r="14" fill="#1f2847" />
      <path
        d="M472 242C472 220 484 212 498 212C512 212 524 220 524 242L526 310H470L472 242Z"
        fill="#2c3763"
      />

      {/* Modern Studio Coffee Table */}
      <rect
        x="212"
        y="264"
        width="216"
        height="14"
        rx="7"
        fill="#ffffff"
        fillOpacity="0.95"
      />
      <rect x="236" y="278" width="10" height="54" rx="4" fill="#6d7899" />
      <rect x="394" y="278" width="10" height="54" rx="4" fill="#6d7899" />

      {/* Cobalt Lounge Sofa Foreground Left */}
      <path
        d="M36 276C36 264 46 254 58 254H212C224 254 234 264 234 276V368C234 376 228 382 220 382H50C42 382 36 376 36 368V276Z"
        fill={`url(#sofa-${uid})`}
      />
      <rect
        x="58"
        y="296"
        width="154"
        height="50"
        rx="10"
        fill="#2e54f2"
        fillOpacity="0.6"
      />

      {/* Laptops on Table */}
      <polygon points="274,264 316,264 306,242 264,242" fill="#171d40" />
      <polygon points="366,264 406,264 416,242 376,242" fill="#232b59" />
    </svg>
  );
}

export default function MissionVision() {
  return (
    <section className="relative w-full py-10 sm:py-16 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.45fr] gap-5 sm:gap-6 items-stretch">
          {/* LEFT CARD: Vivid Royal Cobalt Card with Team Quote & Studio Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 flex flex-col justify-between text-left text-white shadow-[0_18px_46px_-18px_rgba(59,70,255,0.48)]"
            style={{
              background:
                "linear-gradient(156deg, #3b46ff 0%, #4d57ff 58%, #636bff 100%)",
            }}
          >
            <p
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="text-[16.5px] sm:text-[19px] font-medium tracking-[-0.02em] leading-[1.38] text-white/95 max-w-[360px]"
            >
              SoftZeniq was built by a collective of engineers, designers, and
              strategists who care deeply about outcomes.
            </p>

            {/* Embedded Rounded Studio Showcase Card */}
            <div className="mt-7 sm:mt-9 w-full aspect-[16/10.5] rounded-2xl overflow-hidden border border-white/25 shadow-[0_16px_38px_-10px_rgba(12,18,75,0.4)] bg-[#dfe5f3]">
              <StudioCollaborationIllustration />
            </div>
          </motion.div>

          {/* RIGHT CARD: Soft Ice-Lavender Card with Narrative & 3 Key Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#e3e8fc] bg-gradient-to-b from-[#edf1ff] via-[#f1f4ff] to-[#eef2ff] p-6 sm:p-9 lg:p-11 flex flex-col justify-between text-left"
          >
            <div>
              <span className="block text-[11.5px] font-medium text-[#5c6380]">
                About
              </span>

              <h2
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
                className="mt-8 sm:mt-14 lg:mt-18 text-[22px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-medium tracking-[-0.03em] leading-[1.2] text-[#111536] max-w-[700px]"
              >
                Over the years, we&apos;ve helped ambitious founders and B2B
                leaders transform ideas into fast, reliable software—breaking
                through the noise and delighting users at scale.
              </h2>
            </div>

            {/* Bottom 3-Column Metric Row */}
            <div className="mt-12 sm:mt-16 pt-4 grid grid-cols-3 gap-4 sm:gap-8">
              {studioStats.map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    className="text-[26px] sm:text-[34px] lg:text-[38px] font-semibold tracking-[-0.035em] text-[#111536] tabular-nums leading-none"
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] sm:text-[12px] font-medium text-[#555c78]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
