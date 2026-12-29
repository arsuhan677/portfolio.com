"use client";

import { createClient } from "@/utils/supabase/client";
import { ArrowUpRight, LogOut, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import LogoIcon from "../../public/images/logo.png";
import {
  dashboardNavLinks,
  dashboardPageTitles,
  navIconMap,
} from "./navConfig";

const sections: Array<"Overview" | "Content" | "Growth & Leads"> = [
  "Overview",
  "Content",
  "Growth & Leads",
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      toast.success("Signed out cleanly. Returning to website.");
      router.push("/");
      router.refresh();
    } catch {
      router.push("/");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <aside
      className="hidden md:flex w-[264px] shrink-0 flex-col justify-between relative overflow-hidden border-r border-white/[0.08] text-white"
      style={{
        background:
          "linear-gradient(180deg, #090d2d 0%, #0f1547 52%, #141c5e 100%)",
      }}
    >
      {/* Subtle top-right radial glow inside sidebar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[#4f58ff]/25 blur-3xl"
      />

      {/* Brand + Grouped Navigation */}
      <div className="relative z-10 px-4 py-6 overflow-y-auto flex-1">
        <Link
          href="/softzeniq"
          className="flex items-center gap-3 px-2 py-1.5 group"
        >
          <div className="size-9 rounded-full shrink-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#ebe3ff_48%,#b99eff_100%)] shadow-[0_0_20px_rgba(167,139,250,0.4)] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={LogoIcon}
              alt="SoftZeniq"
              width={24}
              height={24}
              className="size-5 object-contain"
            />
          </div>
          <div>
            <div className="text-[17px] font-bold tracking-[-0.025em] text-white leading-none">
              SoftZeniq
            </div>
            <div className="text-[10.5px] font-medium text-[#a9b2ec] mt-1 tracking-wide uppercase">
              Studio CMS
            </div>
          </div>
        </Link>

        <nav aria-label="Dashboard navigation" className="mt-8 space-y-6">
          {sections.map((sectionName) => {
            const links = dashboardNavLinks.filter(
              (item) => item.section === sectionName
            );
            return (
              <div key={sectionName}>
                <div className="px-3 mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-white/40">
                  {sectionName}
                </div>
                <div className="space-y-1">
                  {links.map((item) => {
                    const Icon = navIconMap[item.iconName];
                    const isActive =
                      item.href === "/softzeniq"
                        ? pathname === "/softzeniq"
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150 ${
                          isActive
                            ? "bg-[#3b46ff] text-white shadow-[0_8px_20px_-6px_rgba(59,70,255,0.65)]"
                            : "text-white/70 hover:text-white hover:bg-white/[0.07]"
                        }`}
                      >
                        <Icon className="size-4.5 shrink-0" strokeWidth={1.9} />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Settings, Live Site & Sign Out */}
      <div className="relative z-10 p-4 border-t border-white/[0.08] space-y-1">
        <Link
          href="/softzeniq/settings"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors ${
            pathname === "/softzeniq/settings"
              ? "bg-[#3b46ff] text-white shadow-[0_8px_20px_-6px_rgba(59,70,255,0.65)]"
              : "text-white/70 hover:text-white hover:bg-white/[0.07]"
          }`}
        >
          <Settings className="size-4.5 shrink-0" strokeWidth={1.9} />
          <span>Site Settings</span>
        </Link>

        <Link
          href="/"
          className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-[#b9c2ff] hover:text-white hover:bg-white/[0.07] transition-colors"
        >
          <span>View Live Site</span>
          <ArrowUpRight className="size-4 shrink-0" />
        </Link>

        <button
          type="button"
          disabled={signingOut}
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-rose-300 hover:text-rose-200 hover:bg-rose-500/15 transition-colors cursor-pointer disabled:opacity-50"
        >
          <LogOut className="size-4.5 shrink-0" strokeWidth={1.9} />
          <span>{signingOut ? "Exiting..." : "Exit Studio"}</span>
        </button>
      </div>
    </aside>
  );
}

export function DashboardTopBar({
  mobileSidebar,
}: {
  mobileSidebar: React.ReactNode;
}) {
  const pathname = usePathname();
  const meta =
    dashboardPageTitles[pathname] || {
      title: "Studio CMS",
      subtitle: "Manage website content",
    };

  return (
    <header className="h-16 shrink-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-[#e4e8f7] bg-white/85 backdrop-blur-xl sticky top-0 z-20">
      <div className="flex items-center gap-3 min-w-0">
        {mobileSidebar}
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-semibold tracking-[-0.02em] text-[#111536] truncate">
            {meta.title}
          </div>
          <div className="hidden sm:block text-[11.5px] text-[#68708d] truncate">
            {meta.subtitle}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#dce3ff] bg-[#f4f6ff] hover:bg-[#eaefff] px-3.5 py-1.5 text-xs font-medium text-[#111536] transition-colors"
        >
          <span>Live Website</span>
          <ArrowUpRight className="size-3.5 text-[#3b46ff]" />
        </Link>

        <Link
          href="/softzeniq/settings"
          title="Site Settings"
          className="size-9 rounded-full bg-[radial-gradient(circle_at_30%_25%,#e9ecff_0%,#b9c3ff_100%)] border border-[#dce3ff] flex items-center justify-center text-[#111536] font-bold text-xs shadow-2xs hover:scale-105 transition-transform"
        >
          SZ
        </Link>
      </div>
    </header>
  );
}
