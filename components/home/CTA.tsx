import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FlutedGlassOverlay } from "../shared/FlutedGlassOverlay";
import { Reveal } from "../shared/Revel";

export default function CTA() {
  return (
    <section className="relative w-full overflow-hidden py-20 sm:py-28 lg:py-34">
      {/* ======================================================== */}
      {/* Layered Atmospheric Blue-Violet Gradient Band */}
      {/* ======================================================== */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(168deg, #1b2075 0%, #2b329d 32%, #4e4ce4 66%, #8d8bf9 89%, #b8b6fc 100%)",
        }}
      />

      {/* Soft Luminous Lavender Mist Glow on Bottom Left & Right Corners */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 88% 92%, rgba(226, 224, 255, 0.55) 0%, transparent 72%), radial-gradient(ellipse 58% 54% at 10% 90%, rgba(164, 160, 255, 0.36) 0%, transparent 72%)",
        }}
      />

      {/* Subtle Deep Indigo Top Framing */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(18, 22, 82, 0.55) 0%, transparent 100%)",
        }}
      />

      {/* Subtle Architectural Fluted Frosted-Glass Texture */}
      <FlutedGlassOverlay variant="band" />

      {/* Centered Content Container (Aligned 1440px Global Rail) */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          {/* Split-Font Editorial Headline Matching Hero */}
          <h2
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="text-[36px] min-[390px]:text-[40px] sm:text-[54px] md:text-[62px] lg:text-[68px] font-semibold tracking-[-0.045em] leading-[1.01] text-white"
          >
            <span className="block">
              <span>Ready to </span>
              <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.08em]">
                see
              </span>
            </span>
            <span className="block mt-0.5 sm:mt-1">
              <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.08em] pr-1.5 sm:pr-2">
                real
              </span>
              <span>Results</span>
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Centered CTA Buttons ("Let's Contact" Pill + "Book a call ↗") */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 rounded-full bg-white text-[#101336] h-[54px] sm:h-[58px] pl-6 pr-2 text-[14px] sm:text-[14.5px] font-medium shadow-[0_16px_38px_-6px_rgba(12,16,60,0.34)] hover:bg-white/95 hover:shadow-[0_20px_44px_-6px_rgba(12,16,60,0.44)] active:scale-[0.98] transition-all duration-200"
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
