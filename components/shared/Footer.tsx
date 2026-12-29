"use client";

import { subscribeNewsletter } from "@/app/actions/leads";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LogoIcon from "../../public/images/logo.png";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Web Development", href: "/services/web" },
  { label: "Custom Software", href: "/services/software" },
  { label: "Mobile Apps", href: "/services/mobile" },
  { label: "SaaS Products", href: "/services/saas" },
];

const growthLinks = [
  { label: "UI / UX Design", href: "/services/design" },
  { label: "E-commerce", href: "/services/ecommerce" },
  { label: "SEO Optimization", href: "/services/seo" },
  { label: "Ads Campaigns", href: "/services/ads" },
];

export default function Footer({
  customLogoUrl,
}: {
  customLogoUrl?: string | null;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const pathname = usePathname();

  if (pathname.startsWith("/softzeniq") || pathname.startsWith("/admin")) {
    return null;
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setErrorMsg(null);

    const res = await subscribeNewsletter(email);
    setSubmitting(false);

    if (res.success) {
      setSubscribed(true);
      setEmail("");
    } else {
      setErrorMsg(res.error || "Could not subscribe.");
    }
  };

  return (
    <footer className="relative w-full overflow-hidden bg-white border-t border-[#eceff9]">
      {/* Giant Full-Bleed "SOFTZENIQ" Watermark (Jol Chap) Across Footer Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[-1.4vw] z-0 flex justify-center overflow-hidden"
      >
        <span
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
          className="text-[16.4vw] font-extrabold uppercase tracking-[-0.055em] leading-[0.82] whitespace-nowrap text-[#eef0fa]"
        >
          SOFTZENIQ
        </span>
      </div>

      {/* Main Footer Content Container (Matches 1440px Global Rail) */}
      <div
        className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 sm:pb-24 lg:pb-32"
        data-custom-logo={customLogoUrl ? "true" : "false"}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr_1.45fr] gap-10 lg:gap-12 items-start">
          {/* Column 1: Brand + Office & Email */}
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group"
              aria-label="SoftZeniq Home"
            >
              <div className="size-8 rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#ebe4ff_50%,#c5b6ff_100%)] border border-[#e3ddff] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
                <Image
                  src={LogoIcon}
                  alt="SoftZeniq"
                  width={22}
                  height={22}
                  className="size-4.5 object-contain"
                />
              </div>
              <span className="text-[20px] font-bold tracking-[-0.03em] text-[#111536]">
                SoftZeniq
              </span>
            </Link>

            <div className="space-y-4">
              <div>
                <div className="text-[11px] font-medium text-[#5f6684]">
                  Office
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#111536] leading-snug">
                  Dhaka, Bangladesh
                  <br />
                  Remote Worldwide
                </p>
              </div>

              <div>
                <div className="text-[11px] font-medium text-[#5f6684]">
                  Email
                </div>
                <a
                  href="mailto:softzeniq@gmail.com"
                  className="mt-1 inline-block text-[13px] font-medium text-[#111536] hover:text-[#3b46ff] transition-colors"
                >
                  softzeniq@gmail.com
                </a>
              </div>
            </div>

            <p className="pt-2 text-[11px] font-medium text-[#707793]">
              © {new Date().getFullYear()} SoftZeniq. All rights reserved.
            </p>
          </div>

          {/* Column 2 & 3: Main + Services / Growth Links */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            {/* Main Navigation */}
            <div>
              <h4 className="text-[12px] font-medium text-[#3b46ff] mb-3.5">
                Main
              </h4>
              <ul className="space-y-2 text-[13px] font-medium text-[#111536]">
                {mainLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-[#3b46ff] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services & Growth Links */}
            <div className="space-y-6">
              <div>
                <h4 className="text-[12px] font-medium text-[#3b46ff] mb-3.5">
                  Services
                </h4>
                <ul className="space-y-2 text-[13px] font-medium text-[#111536]">
                  {serviceLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-[#3b46ff] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[12px] font-medium text-[#3b46ff] mb-3.5">
                  Growth
                </h4>
                <ul className="space-y-2 text-[13px] font-medium text-[#111536]">
                  {growthLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-[#3b46ff] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter Pill Input */}
          <div className="w-full max-w-[440px]">
            <h4
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
              className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.025em] text-[#111536]"
            >
              Newsletter for updates
            </h4>
            <p className="mt-1.5 text-[12.5px] sm:text-[13px] text-[#5c6380]">
              Subscribe to get more updates
            </p>

            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="flex items-center rounded-full bg-[#eef2ff]/95 border border-[#e0e6ff] p-1.5 pl-5 focus-within:border-[#3b46ff]/50 focus-within:bg-[#f2f5ff] transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 min-w-0 bg-transparent text-[13px] text-[#111536] placeholder:text-[#7c839e] focus:outline-none pr-3"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe to newsletter"
                  className="size-9.5 sm:size-10 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] disabled:opacity-60 text-white flex items-center justify-center shrink-0 shadow-[0_8px_18px_-4px_rgba(59,70,255,0.45)] transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
                  {subscribed ? (
                    <Check className="size-4" strokeWidth={2.4} />
                  ) : (
                    <ArrowUpRight className="size-4" strokeWidth={2.2} />
                  )}
                </button>
              </div>

              {subscribed && (
                <p className="mt-2.5 text-xs font-medium text-emerald-600 flex items-center gap-1.5 pl-2">
                  <Check className="size-3.5" />
                  Subscribed! Thank you for joining.
                </p>
              )}
              {errorMsg && (
                <p className="mt-2.5 text-xs text-destructive pl-2">
                  {errorMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
