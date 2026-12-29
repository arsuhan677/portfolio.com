"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Megaphone,
  Palette,
  Plus,
  Rocket,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LogoIcon from "../../public/images/logo.png";

// Two-column categorized services mega menu
const serviceCategories = [
  {
    category: "Development & Engineering",
    items: [
      {
        slug: "web",
        title: "Web Development",
        desc: "Lightning-fast websites and platforms engineered to convert.",
        icon: Code2,
      },
      {
        slug: "software",
        title: "Custom Software",
        desc: "Bespoke platforms, ERPs, CRMs, and APIs tailored to you.",
        icon: Cpu,
      },
      {
        slug: "mobile",
        title: "Mobile App Development",
        desc: "Native-feel iOS & Android apps built for performance.",
        icon: Smartphone,
      },
      {
        slug: "saas",
        title: "SaaS Product Development",
        desc: "Zero-to-one SaaS products shipped by senior engineering teams.",
        icon: Rocket,
      },
    ],
  },
  {
    category: "Design & Growth Marketing",
    items: [
      {
        slug: "design",
        title: "UI / UX Design",
        desc: "Research-driven product design that elevates your brand.",
        icon: Palette,
      },
      {
        slug: "ecommerce",
        title: "E-commerce Development",
        desc: "Optimized storefronts that turn browsers into paying buyers.",
        icon: ShoppingCart,
      },
      {
        slug: "seo",
        title: "SEO Optimization",
        desc: "Rank higher, capture high-intent search, and compound traffic.",
        icon: Search,
      },
      {
        slug: "ads",
        title: "Ads Campaign Management",
        desc: "Performance ads with positive ROAS on Meta and Google.",
        icon: Megaphone,
      },
    ],
  },
];

type NavItem = {
  to: string;
  label: string;
  hasDropdown?: boolean;
};

const navItems: NavItem[] = [
  { to: "/services", label: "Services", hasDropdown: true },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Work" },
  { to: "/contact", label: "Contact" },
];

export function Navbar({ customLogoUrl }: { customLogoUrl?: string | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeMenus = () => {
      setMobileOpen(false);
      setServicesDropdownOpen(false);
      setMobileServicesOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenus();
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMenus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", closeMenus);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", closeMenus);
      document.removeEventListener("pointerdown", handlePointerDown);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const closeAllMenus = () => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
  };

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 160);
  };

  // Hide on admin/backend paths
  if (pathname.startsWith("/softzeniq") || pathname.startsWith("/admin")) {
    return null;
  }

  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 px-3.5 sm:px-6 pt-3.5 sm:pt-5 pointer-events-none"
      data-custom-logo={customLogoUrl ? "true" : "false"}
    >
      {/* Floating Centered Dark Glass Pill */}
      <div
        className={`pointer-events-auto mx-auto w-full max-w-[440px] md:max-w-[700px] lg:max-w-[740px] rounded-full border border-white/[0.14] backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "bg-[#111538]/92 shadow-[0_18px_42px_-10px_rgba(4,6,28,0.68),inset_0_1px_0_rgba(255,255,255,0.16)]"
            : "bg-[#161a40]/78 shadow-[0_14px_34px_-10px_rgba(5,7,28,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]"
        }`}
      >
        <div className="h-[58px] sm:h-[60px] px-2.5 sm:pl-3 sm:pr-1.5 flex items-center justify-between gap-4">
          {/* Left: Glowing Pastel Orb + Brand Wordmark */}
          <Link
            href="/"
            onClick={closeAllMenus}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="SoftZeniq Home"
          >
            <div className="relative size-9 rounded-full shrink-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#eadfff_45%,#b99eff_100%)] shadow-[0_0_20px_rgba(181,152,255,0.45),inset_0_1px_2px_rgba(255,255,255,0.95)] transition-transform duration-200 group-hover:scale-105">
              <Image
                src={LogoIcon}
                alt="SoftZeniq"
                width={28}
                height={28}
                priority
                className="size-5 object-contain"
              />
            </div>
            <span className="text-white font-bold tracking-[-0.03em] text-[18.5px] sm:text-[17.5px] leading-none">
              SoftZeniq
            </span>
          </Link>

          {/* Center Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-5 lg:gap-6"
          >
            {navItems.map((item) => {
              if (item.hasDropdown) {
                const isOpenOrActive = isServicesActive || servicesDropdownOpen;

                return (
                  <div
                    key={item.to}
                    className="relative py-2"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      href={item.to}
                      onClick={closeAllMenus}
                      className={`inline-flex items-center gap-1 text-[13.5px] transition-colors duration-150 ${
                        isOpenOrActive
                          ? "font-medium text-white"
                          : "font-normal text-white/88 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`size-3.5 text-white/70 transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </Link>

                    {/* 2-Column Categorized Services Dropdown */}
                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.985 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.985 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute left-1/2 -translate-x-[36%] lg:-translate-x-1/2 top-full pt-3.5 w-[640px] max-w-[calc(100vw-2rem)] pointer-events-auto z-50"
                        >
                          <div className="bg-[#0d1026]/95 backdrop-blur-2xl rounded-2xl border border-white/[0.12] shadow-[0_24px_60px_-12px_rgba(3,5,24,0.75),inset_0_1px_0_rgba(255,255,255,0.1)] p-6 grid grid-cols-2 gap-8 text-left">
                            {serviceCategories.map((group) => (
                              <div key={group.category} className="flex flex-col">
                                <h3 className="text-[11px] font-medium uppercase tracking-wider text-white/45 mb-3">
                                  {group.category}
                                </h3>

                                <div className="flex flex-col gap-3">
                                  {group.items.map((svc) => {
                                    const Icon = svc.icon;
                                    const isCurrent =
                                      pathname === `/services/${svc.slug}`;

                                    return (
                                      <Link
                                        key={svc.slug}
                                        href={`/services/${svc.slug}`}
                                        onClick={() =>
                                          setServicesDropdownOpen(false)
                                        }
                                        className={`group flex items-start gap-3 p-2 -mx-2 rounded-xl transition-colors duration-150 ${
                                          isCurrent
                                            ? "bg-white/[0.10]"
                                            : "hover:bg-white/[0.06]"
                                        }`}
                                      >
                                        <div className="size-8 rounded-lg border border-white/[0.12] bg-white/[0.06] flex items-center justify-center text-[#b7acff] shrink-0 group-hover:border-[#8e85ff]/60 group-hover:bg-[#6a63f6]/25 group-hover:text-white transition-colors">
                                          <Icon
                                            className="size-4"
                                            strokeWidth={1.75}
                                          />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                          <div className="text-[13px] font-semibold text-white leading-tight group-hover:text-[#cbc4ff] transition-colors">
                                            {svc.title}
                                          </div>
                                          <p className="text-xs text-white/55 leading-snug mt-1">
                                            {svc.desc}
                                          </p>
                                        </div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const active =
                pathname === item.to ||
                (item.to === "/portfolio" && pathname === "/work");

              return (
                <Link
                  key={item.to}
                  href={item.to}
                  onClick={closeAllMenus}
                  className={`text-[13.5px] transition-colors duration-150 ${
                    active
                      ? "font-medium text-white"
                      : "font-normal text-white/88 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Desktop CTA Pill (Matches Reference Pill + White Circle Arrow) */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/contact"
              onClick={closeAllMenus}
              className="group inline-flex items-center gap-3.5 rounded-full bg-white/[0.18] hover:bg-white/[0.25] border border-white/[0.14] h-[48px] pl-5 pr-1.5 text-[13.5px] font-medium text-white transition-all duration-200 active:scale-[0.98]"
            >
              <span>Send Inquiry</span>
              <span className="size-9 rounded-full bg-white text-[#101336] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.2}
                />
              </span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button ("+" morphing to "x" matching Mobile Screenshot) */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="size-10 rounded-full flex items-center justify-center text-white/95 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
            >
              <Plus
                className={`size-6 transition-transform duration-200 ${
                  mobileOpen ? "rotate-45" : "rotate-0"
                }`}
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden pointer-events-auto mx-auto mt-2.5 w-full max-w-[460px] rounded-3xl overflow-hidden bg-[#0c0f26]/95 backdrop-blur-2xl border border-white/[0.12] shadow-[0_24px_50px_-10px_rgba(4,5,24,0.72),inset_0_1px_0_rgba(255,255,255,0.1)]"
          >
            <div className="p-4 flex flex-col gap-1">
              {/* Mobile Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm rounded-xl transition-colors ${
                    isServicesActive
                      ? "text-white font-semibold bg-white/[0.10]"
                      : "text-white/85 font-medium hover:bg-white/[0.06]"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`size-4 text-white/70 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180 text-white" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-3 pr-1.5 py-2 flex flex-col gap-3"
                    >
                      <Link
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#c0b6ff] hover:bg-white/[0.06]"
                      >
                        All Services →
                      </Link>
                      {serviceCategories.map((group) => (
                        <div key={group.category} className="flex flex-col gap-1">
                          <span className="text-[10px] font-medium text-white/40 px-2.5 uppercase tracking-wider">
                            {group.category}
                          </span>
                          {group.items.map((svc) => {
                            const Icon = svc.icon;
                            return (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-white/80 hover:text-white hover:bg-white/[0.06]"
                              >
                                <div className="size-6 rounded-md border border-white/[0.12] bg-white/[0.05] flex items-center justify-center shrink-0">
                                  <Icon className="size-3 text-[#b7acff]" />
                                </div>
                                <span className="font-medium truncate">
                                  {svc.title}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 text-sm rounded-xl transition-colors ${
                  pathname === "/about"
                    ? "text-white font-semibold bg-white/[0.10]"
                    : "text-white/85 font-medium hover:bg-white/[0.06]"
                }`}
              >
                About
              </Link>

              <Link
                href="/portfolio"
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 text-sm rounded-xl transition-colors ${
                  pathname === "/portfolio" || pathname === "/work"
                    ? "text-white font-semibold bg-white/[0.10]"
                    : "text-white/85 font-medium hover:bg-white/[0.06]"
                }`}
              >
                Work
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 text-sm rounded-xl transition-colors ${
                  pathname === "/contact"
                    ? "text-white font-semibold bg-white/[0.10]"
                    : "text-white/85 font-medium hover:bg-white/[0.06]"
                }`}
              >
                Contact
              </Link>

              {/* Mobile Primary CTA Pill */}
              <div className="pt-3 mt-2 border-t border-white/[0.1]">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-between rounded-full bg-white text-[#0d1026] pl-5 pr-1.5 py-1.5 text-sm font-semibold shadow-lg active:scale-[0.99] transition-transform"
                >
                  <span>Send Inquiry</span>
                  <span className="size-8 rounded-full bg-[#0d1026] text-white flex items-center justify-center">
                    <ArrowUpRight className="size-4" strokeWidth={2.2} />
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
