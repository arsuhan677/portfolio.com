import Link from "next/link";

const teamMembers = [
  {
    name: "Arif Rahman",
    role: "at SoftZeniq · Principal Architect",
    variant: 0 as const,
  },
  {
    name: "Nadia Karim",
    role: "at SoftZeniq · Head of Product Design",
    variant: 1 as const,
  },
  {
    name: "Tanvir Hasan",
    role: "at SoftZeniq · Lead Systems Engineer",
    variant: 2 as const,
  },
];

function MonochromePortrait({ variant }: { variant: 0 | 1 | 2 }) {
  // Editorial Monochrome Studio Portrait Artwork Matching Reference Cards
  if (variant === 0) {
    return (
      <svg viewBox="0 0 320 350" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="portBg0" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ebedf2" />
            <stop offset="100%" stopColor="#dde0e7" />
          </linearGradient>
          <linearGradient id="suit0" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#262830" />
            <stop offset="100%" stopColor="#121318" />
          </linearGradient>
        </defs>
        <rect width="320" height="350" fill="url(#portBg0)" />
        {/* Blazer Shoulders */}
        <path
          d="M42 350C48 278 96 248 160 248C224 248 272 278 278 350H42Z"
          fill="url(#suit0)"
        />
        {/* Crisp White Inner Collar */}
        <polygon points="136,248 160,310 184,248" fill="#f7f8fa" />
        <polygon points="122,248 144,296 160,262" fill="#2f323d" />
        <polygon points="198,248 176,296 160,262" fill="#1b1d24" />
        {/* Neck & Chin Shadow */}
        <rect x="138" y="210" width="44" height="44" rx="14" fill="#c7cad1" />
        {/* Face */}
        <path
          d="M118 144C118 112 136 92 160 92C184 92 202 112 202 144V176C202 206 183 226 160 226C137 226 118 206 118 176V144Z"
          fill="#d2d5dc"
        />
        {/* Hair & Beard Monochrome Contrast */}
        <path
          d="M114 142C112 102 134 78 162 78C190 78 208 100 206 140C196 118 178 106 158 108C136 110 122 122 114 142Z"
          fill="#1b1d23"
        />
        <path
          d="M120 182C126 212 142 224 160 224C178 224 194 212 200 182C194 194 178 202 160 202C142 202 126 194 120 182Z"
          fill="#282a33"
          fillOpacity="0.45"
        />
        {/* Subtle Facial Features */}
        <path d="M138 152H150M170 152H182" stroke="#1f2128" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M150 192C156 195 164 195 170 192" stroke="#2c2e38" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 320 350" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="portBg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eeeff3" />
            <stop offset="100%" stopColor="#dfe2e8" />
          </linearGradient>
        </defs>
        <rect width="320" height="350" fill="url(#portBg1)" />
        {/* Crisp White Shirt + Blazer Draped Over Shoulder */}
        <path
          d="M52 350C60 282 104 252 160 252C216 252 260 282 268 350H52Z"
          fill="#f8f9fb"
        />
        <path
          d="M174 254C224 256 262 288 268 350H194L174 254Z"
          fill="#20222a"
        />
        {/* Tie Accent */}
        <polygon points="154,256 166,256 169,326 160,338 151,326" fill="#2d303a" />
        {/* Neck */}
        <rect x="139" y="212" width="42" height="44" rx="12" fill="#cacdd4" />
        {/* Face Three-Quarter Look */}
        <path
          d="M122 140C122 108 139 90 162 90C185 90 202 108 202 140V174C202 204 184 222 162 222C140 222 122 204 122 174V140Z"
          fill="#d6d9df"
        />
        {/* Cropped Sleek Hair */}
        <path
          d="M120 134C118 96 138 78 164 78C190 78 206 96 204 132C194 112 174 104 152 106C136 108 126 118 120 134Z"
          fill="#191b21"
        />
        <path d="M138 148H149M169 148H180" stroke="#1e2027" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M150 189C156 192 164 192 169 189" stroke="#2c2e38" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 350" fill="none" className="w-full h-full">
      <defs>
        <linearGradient id="portBg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecedef" />
          <stop offset="100%" stopColor="#dfe1e6" />
        </linearGradient>
      </defs>
      <rect width="320" height="350" fill="url(#portBg2)" />
      {/* Tailored Dark Jacket */}
      <path
        d="M46 350C54 278 100 246 160 246C220 246 266 278 274 350H46Z"
        fill="#16171d"
      />
      <path d="M132 248L160 318L188 248" stroke="#31343e" strokeWidth="4" fill="none" />
      {/* Neck */}
      <rect x="139" y="210" width="42" height="42" rx="12" fill="#c7cad1" />
      {/* Face */}
      <path
        d="M120 142C120 110 138 92 160 92C182 92 200 110 200 142V176C200 204 182 222 160 222C138 222 120 204 120 176V142Z"
        fill="#d5d8de"
      />
      {/* Styled Hair */}
      <path
        d="M118 136C116 98 136 78 160 78C186 78 204 96 202 136C190 114 174 106 156 108C138 110 126 120 118 136Z"
        fill="#171920"
      />
      {/* Subtle Glasses / Brow Contrast */}
      <path d="M138 150H150M170 150H182" stroke="#181a21" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M152 190C157 193 163 193 168 190" stroke="#2c2e38" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export default function Team() {
  return (
    <section className="relative w-full py-14 sm:py-22 bg-background">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Centered Header ("SoftZeniq team") */}
        <div className="text-center max-w-2xl mx-auto">
          <h2
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="text-[32px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-semibold tracking-[-0.04em] leading-[1.05] text-[#111536]"
          >
            <span>SoftZeniq </span>
            <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.08em]">
              team
            </span>
          </h2>
          <p className="mt-2.5 text-[12.5px] sm:text-[13.5px] text-[#454b66]">
            Behind every product is a dedicated team of specialists.
          </p>
        </div>

        {/* 4-Column Grid: 3 Monochrome Member Cards + 1 Periwinkle Stats Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {teamMembers.map((member) => (
            <div key={member.name} className="group flex flex-col text-left">
              <div className="relative aspect-[4/4.3] w-full rounded-2xl overflow-hidden bg-[#eaecef] border border-[#e3e5ec] shadow-[0_12px_30px_-18px_rgba(17,21,54,0.12)] transition-transform duration-300 group-hover:-translate-y-1">
                <MonochromePortrait variant={member.variant} />
              </div>

              <h3
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
                className="mt-3.5 text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] text-[#111536] group-hover:text-[#3b46ff] transition-colors"
              >
                {member.name}
              </h3>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#5c6380]">
                {member.role}
              </p>
            </div>
          ))}

          {/* 4th Card: Soft Periwinkle Highlight Card ("30+ team members") */}
          <div className="flex flex-col text-left">
            <div
              className="aspect-[4/4.3] w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-[#d3dfff] shadow-[0_14px_34px_-18px_rgba(59,70,255,0.2)]"
              style={{
                background:
                  "linear-gradient(155deg, #d7e2ff 0%, #e4ecff 55%, #eef3ff 100%)",
              }}
            >
              <div>
                <h3
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.03em] text-[#111536]"
                >
                  30+ team members
                </h3>
                <p className="mt-2.5 text-[12.5px] sm:text-[13px] text-[#3f4766] leading-[1.55]">
                  We have more than 30+ expert engineers, designers, and
                  strategists driving our strength.
                </p>
              </div>

              {/* Bottom Left Social Marks ("in  X") */}
              <div className="flex items-center gap-4 text-[#111536]">
                <Link
                  href="/contact"
                  aria-label="Connect with SoftZeniq on LinkedIn"
                  className="text-[14px] font-bold tracking-tight hover:text-[#3b46ff] transition-colors"
                >
                  in
                </Link>
                <Link
                  href="/contact"
                  aria-label="Connect with SoftZeniq on X"
                  className="text-[14px] font-semibold hover:text-[#3b46ff] transition-colors"
                >
                  𝕏
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
