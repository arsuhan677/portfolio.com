import { FlutedGlassOverlay } from "@/components/shared/FlutedGlassOverlay";
import { createClient } from "@/utils/supabase/server";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  Inbox,
  Mail,
  MessageSquareQuote,
  Settings,
  Sparkles,
  Tags,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

type OverviewProject = {
  id: string;
  title: string;
  category: string;
  show_on_home?: boolean;
  link?: string | null;
  created_at?: string;
};

type OverviewService = {
  id: string;
  title: string;
  slug: string;
  status: string;
};

type OverviewInquiry = {
  id: string;
  name: string;
  email: string;
  project_type: string;
  status: string;
  created_at: string;
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const [
    projectsRes,
    servicesRes,
    categoriesRes,
    testimonialsRes,
    pricingRes,
    statsRes,
    inquiriesRes,
    subscribersRes,
    settingsRes,
  ] = await Promise.all([
    supabase
      .from("projects")
      .select("id, title, category, show_on_home, link, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("services")
      .select("id, title, slug, status")
      .order("display_order", { ascending: true }),
    supabase.from("categories").select("id, name"),
    supabase
      .from("testimonials")
      .select("id, name, role, rating, created_at")
      .order("created_at", { ascending: false }),
    supabase.from("pricing_plans").select("id, name"),
    supabase.from("stats").select("id, label, value"),
    supabase
      .from("inquiries")
      .select("id, name, email, project_type, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }),
    supabase.from("site_settings").select("header_logo, favicon").eq("id", 1).maybeSingle(),
  ]);

  const projects = (projectsRes.data || []) as OverviewProject[];
  const services = (servicesRes.data || []) as OverviewService[];
  const categories = categoriesRes.data || [];
  const testimonials = testimonialsRes.data || [];
  const pricingCount = pricingRes.data?.length || 0;
  const statsCount = statsRes.data?.length || 0;

  const inquiriesAvailable = !inquiriesRes.error;
  const inquiries = (inquiriesRes.data || []) as OverviewInquiry[];
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const subscriberCount = subscribersRes.count || 0;

  const homeProjectsCount = projects.filter((p) => p.show_on_home).length;
  const publishedServicesCount = services.filter(
    (s) => s.status === "published"
  ).length;
  const avgRating =
    testimonials.length > 0
      ? (
          testimonials.reduce((acc, t) => acc + (Number(t.rating) || 5), 0) /
          testimonials.length
        ).toFixed(1)
      : "5.0";

  // Category distribution for real chart bars
  const categoryCounts = new Map<string, number>();
  projects.forEach((p) => {
    const key = p.category || "Uncategorized";
    categoryCounts.set(key, (categoryCounts.get(key) || 0) + 1);
  });
  const distribution = Array.from(categoryCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const maxCategoryCount = Math.max(
    1,
    ...distribution.map((item) => item.count)
  );

  const kpiCards = [
    {
      label: "Total Projects",
      value: String(projects.length),
      meta: `${homeProjectsCount} featured on Home`,
      href: "/softzeniq/projects",
      icon: FolderKanban,
      accentBg: "bg-[#eef2ff] text-[#3b46ff] border-[#dce3ff]",
    },
    {
      label: "Active Services",
      value: String(publishedServicesCount),
      meta: `${services.length} total offerings`,
      href: "/softzeniq/services",
      icon: Briefcase,
      accentBg: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
    },
    {
      label: "Client Reviews",
      value: String(testimonials.length),
      meta: `${avgRating} ★ average rating`,
      href: "/softzeniq/testimonials",
      icon: MessageSquareQuote,
      accentBg: "bg-amber-50 text-amber-600 border-amber-200/70",
    },
    {
      label: "Inquiries & Leads",
      value: inquiriesAvailable ? String(inquiries.length) : "Setup",
      meta: inquiriesAvailable
        ? `${newInquiriesCount} new · ${subscriberCount} subscribers`
        : "Run leads SQL migration",
      href: "/softzeniq/inquiries",
      icon: Inbox,
      accentBg: "bg-violet-50 text-violet-600 border-violet-200/70",
    },
  ];

  const hasCustomLogo = Boolean(settingsRes.data?.header_logo);

  return (
    <div className="max-w-[1440px] mx-auto space-y-6 sm:space-y-8">
      {/* Executive Atmospheric Studio Banner */}
      <section className="relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-[0_20px_50px_-18px_rgba(24,32,120,0.45)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, #0b1038 0%, #1c2473 45%, #3b46ff 100%)",
          }}
        />
        <FlutedGlassOverlay variant="band" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white/95">
              <Sparkles className="size-3.5 text-[#c7ceff]" />
              SoftZeniq Command Center
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-white">
              Manage your entire agency from one place.
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
              Live overview synced with Supabase ({categories.length} categories,{" "}
              {pricingCount} pricing plans, {statsCount} hero stats). Updates
              revalidate public pages automatically.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/softzeniq/projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white text-[#101336] pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold shadow-md hover:bg-white/95 transition-all"
            >
              <span>Manage Projects</span>
              <span className="size-7 rounded-full bg-[#101336] text-white flex items-center justify-center transition-transform group-hover:scale-105">
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
            <Link
              href="/softzeniq/inquiries"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-4 py-2.5 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-colors"
            >
              <Mail className="size-4" />
              <span>View Leads</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Real KPI Cards */}
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-[#e3e8f7] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)] hover:border-[#b7c4ff] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#5c6380]">
                  {card.label}
                </span>
                <div
                  className={`size-9 rounded-xl border flex items-center justify-center ${card.accentBg}`}
                >
                  <Icon className="size-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#111536] tabular-nums">
                {card.value}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-[#646c8a]">
                <span>{card.meta}</span>
                <ArrowUpRight className="size-3.5 text-[#3b46ff] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Main Analytics + Recent Activity Split */}
      <div className="grid gap-5 lg:grid-cols-7">
        {/* Left: Real Portfolio Category Distribution & CMS Health */}
        <div className="lg:col-span-4 rounded-2xl border border-[#e3e8f7] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#111536]">
                  Portfolio Category Distribution
                </h2>
                <p className="text-xs text-[#646c8a] mt-0.5">
                  Projects indexed per category in your live showcase
                </p>
              </div>
              <Link
                href="/softzeniq/categories"
                className="text-xs font-semibold text-[#3b46ff] hover:underline inline-flex items-center gap-1"
              >
                <Tags className="size-3.5" />
                Categories
              </Link>
            </div>

            {distribution.length > 0 ? (
              <div className="space-y-4">
                {distribution.map((cat) => {
                  const pct = Math.round((cat.count / maxCategoryCount) * 100);
                  return (
                    <div key={cat.name}>
                      <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                        <span className="text-[#111536]">{cat.name}</span>
                        <span className="text-[#5c6380] tabular-nums">
                          {cat.count} {cat.count === 1 ? "project" : "projects"}
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#eef2ff] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#3b46ff] to-[#7470f7]"
                          style={{ width: `${Math.max(10, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 text-center rounded-2xl bg-[#f6f8ff] border border-[#e5eaff]">
                <TrendingUp className="size-6 text-[#3b46ff] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#111536]">
                  No projects in database yet
                </p>
                <p className="text-xs text-[#646c8a] mt-1">
                  Add projects in the Projects module to view category breakdown.
                </p>
              </div>
            )}
          </div>

          {/* Bottom CMS Checklist Strip */}
          <div className="mt-7 pt-5 border-t border-[#edf0fa] grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/softzeniq/pricing"
              className="rounded-xl bg-[#f5f7fe] hover:bg-[#edf1ff] border border-[#e4e9fb] p-3.5 transition-colors"
            >
              <div className="text-[11px] font-medium text-[#5c6380]">
                Pricing Tiers
              </div>
              <div className="mt-1 text-lg font-bold text-[#111536]">
                {pricingCount} Plans
              </div>
            </Link>
            <Link
              href="/softzeniq/stats"
              className="rounded-xl bg-[#f5f7fe] hover:bg-[#edf1ff] border border-[#e4e9fb] p-3.5 transition-colors"
            >
              <div className="text-[11px] font-medium text-[#5c6380]">
                Hero Counters
              </div>
              <div className="mt-1 text-lg font-bold text-[#111536]">
                {statsCount} Stats
              </div>
            </Link>
            <Link
              href="/softzeniq/settings"
              className="rounded-xl bg-[#f5f7fe] hover:bg-[#edf1ff] border border-[#e4e9fb] p-3.5 transition-colors"
            >
              <div className="text-[11px] font-medium text-[#5c6380]">
                Brand Assets
              </div>
              <div className="mt-1 text-sm font-semibold text-[#111536] flex items-center gap-1.5">
                {hasCustomLogo ? (
                  <>
                    <CheckCircle2 className="size-4 text-emerald-600" />
                    <span>Custom Set</span>
                  </>
                ) : (
                  <>
                    <Settings className="size-4 text-[#3b46ff]" />
                    <span>Default Active</span>
                  </>
                )}
              </div>
            </Link>
          </div>
        </div>

        {/* Right: Recent Projects + Recent Leads Feed */}
        <div className="lg:col-span-3 rounded-2xl border border-[#e3e8f7] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)] flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#111536]">
                Recent Activity
              </h2>
              <p className="text-xs text-[#646c8a] mt-0.5">
                Latest portfolio entries &amp; client inquiries
              </p>
            </div>
            <Link
              href="/softzeniq/projects"
              className="text-xs font-semibold text-[#3b46ff] hover:underline"
            >
              See all
            </Link>
          </div>

          <div className="space-y-3 flex-1">
            {inquiries.slice(0, 2).map((inq) => (
              <Link
                key={inq.id}
                href="/softzeniq/inquiries"
                className="flex items-center justify-between gap-3 rounded-xl bg-[#f4f6ff] hover:bg-[#eaf0ff] border border-[#e1e7ff] px-4 py-3 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#3b46ff] flex items-center gap-1.5">
                    <Inbox className="size-3.5" />
                    <span>New Lead · {inq.project_type}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#111536] truncate mt-0.5">
                    {inq.name}
                  </div>
                  <div className="text-[11px] text-[#646c8a] truncate">
                    {inq.email}
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-white border border-[#dce3ff] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase text-[#3b46ff]">
                  {inq.status}
                </span>
              </Link>
            ))}

            {projects.slice(0, inquiries.length > 0 ? 3 : 5).map((p) => (
              <Link
                key={p.id}
                href="/softzeniq/projects"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#eceff9] hover:border-[#cdd7ff] hover:bg-[#fafbff] px-4 py-3 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#111536] truncate">
                    {p.title}
                  </div>
                  <div className="text-xs text-[#646c8a] mt-0.5">
                    Category: {p.category}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    p.show_on_home
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                      : "bg-[#f4f6ff] text-[#5c6380] border border-[#e3e8f7]"
                  }`}
                >
                  {p.show_on_home ? "Home" : "Portfolio"}
                </span>
              </Link>
            ))}

            {projects.length === 0 && inquiries.length === 0 && (
              <div className="py-10 text-center text-xs text-[#646c8a]">
                No recent projects or inquiries found yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
