const values = [
  {
    icon: "infinity" as const,
    title: "Bold work wins",
    text: "We challenge conventions, push architectural craft, and build products that stand out—because safe ideas don't spark real growth.",
  },
  {
    icon: "percent" as const,
    title: "Performance over promises",
    text: "We don't rely on buzzwords or empty claims—every release is engineered, benchmarked, and optimized for results you can actually see.",
  },
  {
    icon: "bars" as const,
    title: "Think smart, act fast",
    text: "In a fast-moving digital landscape, we combine agile sprints with clear system architecture to keep you ahead of the curve.",
  },
];

function ValueMinimalIcon({ type }: { type: "infinity" | "percent" | "bars" }) {
  if (type === "infinity") {
    return (
      <svg viewBox="0 0 36 22" fill="none" className="h-6 w-auto text-[#3b46ff]">
        <path
          d="M11 17C7.1 17 4 14.3 4 11C4 7.7 7.1 5 11 5C15.5 5 17.5 11 18 11C18.5 11 20.5 17 25 17C28.9 17 32 14.3 32 11C32 7.7 28.9 5 25 5C20.5 5 18.5 11 18 11C17.5 11 15.5 17 11 17Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "percent") {
    return (
      <svg viewBox="0 0 28 28" fill="none" className="size-6 text-[#3b46ff]">
        <path
          d="M21 7L7 21"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="9.5" cy="9.5" r="2.75" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18.5" cy="18.5" r="2.75" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" fill="none" className="size-6 text-[#3b46ff]">
      <path
        d="M7 22V14M14 22V6M21 22V10"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function WhyUs() {
  return (
    <section className="relative w-full py-14 sm:py-22 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Centered Header ("Values / Bold Values Behind / Every Breakthrough") */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="block text-[11.5px] font-medium text-[#5c6380] mb-3">
            Values
          </span>

          <h2
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#111536]"
          >
            <span className="block">
              <span>Bold Values </span>
              <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.08em]">
                Behind
              </span>
            </span>
            <span className="block mt-0.5">
              <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.08em] pr-1.5">
                Every
              </span>
              <span>Breakthrough</span>
            </span>
          </h2>
        </div>

        {/* 3-Column Values Grid With Subtle Vertical Dividers */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e8f3]">
          {values.map((item, idx) => (
            <div
              key={item.title}
              className={`py-7 md:py-4 text-left ${
                idx === 0
                  ? "md:pr-8 lg:pr-10"
                  : idx === 1
                  ? "md:px-8 lg:px-10"
                  : "md:pl-8 lg:pl-10"
              }`}
            >
              <div className="mb-8 sm:mb-10">
                <ValueMinimalIcon type={item.icon} />
              </div>

              <h3
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
                className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.025em] text-[#111536]"
              >
                {item.title}
              </h3>

              <p className="mt-2.5 text-[12.5px] sm:text-[13.5px] text-[#4e5570] leading-[1.6] max-w-[360px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
