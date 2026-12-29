"use client";

import { createClient } from "@/utils/supabase/client";
import { ArrowUpRight, LogOut, Menu, Settings, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import LogoIcon from "../../public/images/logo.png";
import { dashboardNavLinks, navIconMap } from "./navConfig";

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const closeMenu = () => setIsOpen(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      toast.success("Signed out cleanly.");
      closeMenu();
      router.push("/");
      router.refresh();
    } catch {
      closeMenu();
      router.push("/");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open dashboard menu"
        className="md:hidden size-9 rounded-xl border border-[#dce3ff] bg-[#f4f6ff] text-[#111536] hover:bg-[#e8edff] flex items-center justify-center cursor-pointer"
      >
        <Menu className="size-4.5" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-[#070a23]/55 z-40 md:hidden backdrop-blur-sm"
          onClick={closeMenu}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 text-white border-r border-white/[0.08] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col justify-between md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background:
            "linear-gradient(180deg, #090d2d 0%, #0f1547 52%, #141c5e 100%)",
        }}
      >
        <div className="px-4 py-6 overflow-y-auto flex-1">
          <div className="flex items-center justify-between px-2 mb-8">
            <Link href="/softzeniq" onClick={closeMenu} className="flex items-center gap-2.5">
              <div className="size-9 rounded-full shrink-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#ebe3ff_48%,#b99eff_100%)]">
                <Image
                  src={LogoIcon}
                  alt="SoftZeniq"
                  width={24}
                  height={24}
                  className="size-5 object-contain"
                />
              </div>
              <div>
                <div className="text-[16px] font-bold tracking-[-0.02em] text-white leading-none">
                  SoftZeniq
                </div>
                <div className="text-[10px] font-medium text-[#a9b2ec] mt-1 uppercase">
                  Studio CMS
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close dashboard menu"
              className="size-8 rounded-lg bg-white/10 text-white/80 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="size-4.5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {dashboardNavLinks.map((link) => {
              const Icon = navIconMap[link.iconName];
              const isActive =
                link.href === "/softzeniq"
                  ? pathname === "/softzeniq"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#3b46ff] text-white shadow-[0_8px_20px_-6px_rgba(59,70,255,0.65)]"
                      : "text-white/75 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  <Icon className="size-4.5 shrink-0" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/[0.08] space-y-1">
          <Link
            href="/softzeniq/settings"
            onClick={closeMenu}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              pathname === "/softzeniq/settings"
                ? "bg-[#3b46ff] text-white"
                : "text-white/75 hover:text-white hover:bg-white/[0.08]"
            }`}
          >
            <Settings className="size-4.5" />
            <span>Site Settings</span>
          </Link>
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-[#b9c2ff] hover:text-white hover:bg-white/[0.08]"
          >
            <span>View Live Site</span>
            <ArrowUpRight className="size-4" />
          </Link>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-300 hover:bg-rose-500/15 cursor-pointer"
          >
            <LogOut className="size-4.5" />
            <span>{signingOut ? "Exiting..." : "Exit Studio"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
