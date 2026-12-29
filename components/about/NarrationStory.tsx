"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import LogoIcon from "../../public/images/logo.png";

export default function NarrationStory() {
  const [isPlaying, setIsPlaying] = useState(true);
  const uid = useId().replace(/:/g, "");

  return (
    <section className="relative w-full overflow-hidden bg-[#191d38]">
      <div className="relative w-full h-[300px] sm:h-[420px] md:h-[480px] lg:h-[540px] overflow-hidden">
        {/* Atmospheric Collaborative Studio Showcase Art */}
        <motion.div
          animate={
            isPlaying
              ? { scale: [1, 1.025, 1] }
              : { scale: 1 }
          }
          transition={
            isPlaying
              ? { duration: 14, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
          className="absolute inset-0 w-full h-full"
        >
          <svg
            viewBox="0 0 1440 620"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id={`studioBg-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6b6159" />
                <stop offset="45%" stopColor="#8d786a" />
                <stop offset="100%" stopColor="#584b44" />
              </linearGradient>
              <radialGradient id={`sunGlow-${uid}`} cx="52%" cy="32%" r="55%">
                <stop offset="0%" stopColor="#ffe5cc" stopOpacity="0.48" />
                <stop offset="60%" stopColor="#d9b296" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#2c2420" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`monitorScreen-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e4ee6" />
                <stop offset="55%" stopColor="#2c63f8" />
                <stop offset="100%" stopColor="#1c40c4" />
              </linearGradient>
              <linearGradient id={`monitorGlow-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffa5bd" />
                <stop offset="100%" stopColor="#f26b9a" />
              </linearGradient>
              <linearGradient id={`bottomScrim-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a0d22" stopOpacity="0" />
                <stop offset="65%" stopColor="#0a0d22" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#0a0d22" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            {/* Warm Architectural Studio Backdrop */}
            <rect width="1440" height="620" fill={`url(#studioBg-${uid})`} />
            <rect width="1440" height="620" fill={`url(#sunGlow-${uid})`} />

            {/* Soft Studio Window Blinds & Shelves Left/Right */}
            <rect x="0" y="0" width="220" height="620" fill="#2d2623" fillOpacity="0.55" />
            <rect x="1220" y="0" width="220" height="620" fill="#322a27" fillOpacity="0.48" />
            <rect x="0" y="130" width="160" height="12" fill="#1e1917" fillOpacity="0.65" />
            <rect x="0" y="250" width="160" height="12" fill="#1e1917" fillOpacity="0.65" />

            {/* Lounge Background Team Silhouettes Out of Focus */}
            {/* Person Left Seated */}
            <circle cx="348" cy="242" r="32" fill="#26293d" fillOpacity="0.88" />
            <path
              d="M270 365C274 300 310 278 348 278C386 278 422 300 426 365L420 510H276L270 365Z"
              fill="#30488a"
              fillOpacity="0.88"
            />
            {/* Coffee Table Center */}
            <ellipse cx="555" cy="400" rx="140" ry="26" fill="#d9cabd" fillOpacity="0.72" />
            <rect x="520" y="424" width="12" height="100" fill="#6b5c53" fillOpacity="0.75" />
            <rect x="580" y="424" width="12" height="100" fill="#6b5c53" fillOpacity="0.75" />

            {/* Person Center-Right Standing/Collaborating */}
            <circle cx="628" cy="184" r="30" fill="#2e2422" fillOpacity="0.85" />
            <path
              d="M558 308C562 248 594 222 628 222C662 222 694 248 698 308L690 425H566L558 308Z"
              fill="#bc7c58"
              fillOpacity="0.82"
            />

            {/* Foreground Sleek Dark-Aluminum Studio Desk */}
            <polygon points="480,475 1380,445 1440,620 420,620" fill="#2c2934" />
            <polygon points="480,475 1380,445 1380,465 475,495" fill="#464254" />

            {/* Foreground Prominent Studio Display Monitor */}
            {/* Monitor Stand */}
            <rect x="895" y="438" width="66" height="58" fill="#a8b0c4" />
            <polygon points="845,495 1012,492 1030,512 830,512" fill="#d4dae8" />

            {/* Outer Aluminum Bezel */}
            <rect
              x="712"
              y="196"
              width="430"
              height="268"
              rx="18"
              fill="#111428"
            />
            <rect
              x="714"
              y="430"
              width="426"
              height="34"
              rx="4"
              fill="#d5dbe8"
            />
            <circle cx="928" cy="447" r="4" fill="#8b94ab" />

            {/* Crisp Screen Artwork ("Digital Engineering") */}
            <rect
              x="726"
              y="210"
              width="402"
              height="214"
              rx="8"
              fill={`url(#monitorScreen-${uid})`}
            />
            {/* Geometric Pink & Periwinkle Arch Graphic on Monitor */}
            <circle cx="998" cy="402" r="120" fill="#8ea3ff" fillOpacity="0.72" />
            <path
              d="M845 424C845 340 912 272 996 272C1050 272 1098 300 1126 344V424H1058C1058 378 1026 342 986 342C946 342 914 378 914 424H845Z"
              fill={`url(#monitorGlow-${uid})`}
            />
            {/* Screen Typography */}
            <text
              x="756"
              y="256"
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="600"
              letterSpacing="-0.5"
              fontFamily="Inter, system-ui, sans-serif"
            >
              Digital
            </text>
            <text
              x="756"
              y="286"
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="600"
              letterSpacing="-0.5"
              fontFamily="Inter, system-ui, sans-serif"
            >
              Engineering
            </text>

            {/* Bottom Depth Scrim for Clean Contrast */}
            <rect width="1440" height="620" fill={`url(#bottomScrim-${uid})`} />
          </svg>
        </motion.div>

        {/* Bottom-Left SoftZeniq Studio Watermark Overlay */}
        <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-8 z-20 flex items-center gap-2.5 select-none pointer-events-none">
          <div className="size-8 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#ebe3ff_48%,#b49cff_100%)] shadow-[0_0_16px_rgba(167,139,250,0.45)]">
            <Image
              src={LogoIcon}
              alt="SoftZeniq"
              width={20}
              height={20}
              className="size-4.5 object-contain"
            />
          </div>
          <span className="text-white font-semibold tracking-[-0.025em] text-[15px] sm:text-[16px] drop-shadow-sm">
            SoftZeniq
          </span>
        </div>

        {/* Bottom-Right Subtle Interactive Play/Pause Control */}
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? "Pause ambient studio reel" : "Play ambient studio reel"}
          className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-20 size-10 sm:size-11 rounded-full bg-[#0d1026]/85 hover:bg-[#0d1026] border border-white/20 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="size-4 fill-white" />
          ) : (
            <Play className="size-4 fill-white ml-0.5" />
          )}
        </button>
      </div>
    </section>
  );
}
