import { MobileSidebar } from "@/components/dashboard/MobileSidebar";
import {
  DashboardSidebar,
  DashboardTopBar,
} from "@/components/dashboard/SidebarNav";
import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Studio Dashboard | SoftZeniq",
  description: "Content Management Dashboard for SoftZeniq",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full bg-[#f5f7fe] overflow-hidden text-[#111536] font-sans">
      <DashboardSidebar />

      <main className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto">
        <DashboardTopBar mobileSidebar={<MobileSidebar />} />

        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </main>

      <Toaster richColors position="bottom-right" />
    </div>
  );
}
