import {
  BarChart3,
  Briefcase,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  Settings,
  Tags,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type DashboardNavLink = {
  href: string;
  label: string;
  section: "Overview" | "Content" | "Growth & Leads";
  iconName:
    | "overview"
    | "projects"
    | "services"
    | "categories"
    | "testimonials"
    | "pricing"
    | "stats"
    | "inquiries"
    | "settings";
};

export const dashboardNavLinks: DashboardNavLink[] = [
  { href: "/softzeniq", label: "Overview", section: "Overview", iconName: "overview" },
  { href: "/softzeniq/projects", label: "Projects", section: "Content", iconName: "projects" },
  { href: "/softzeniq/services", label: "Services", section: "Content", iconName: "services" },
  { href: "/softzeniq/categories", label: "Categories", section: "Content", iconName: "categories" },
  {
    href: "/softzeniq/testimonials",
    label: "Testimonials",
    section: "Content",
    iconName: "testimonials",
  },
  { href: "/softzeniq/pricing", label: "Pricing Plans", section: "Growth & Leads", iconName: "pricing" },
  { href: "/softzeniq/stats", label: "Hero Stats", section: "Growth & Leads", iconName: "stats" },
  {
    href: "/softzeniq/inquiries",
    label: "Inquiries & Leads",
    section: "Growth & Leads",
    iconName: "inquiries",
  },
];

export const navIconMap: Record<DashboardNavLink["iconName"], LucideIcon> = {
  overview: LayoutDashboard,
  projects: FolderKanban,
  services: Briefcase,
  categories: Tags,
  testimonials: MessageSquareQuote,
  pricing: BarChart3,
  stats: TrendingUp,
  inquiries: Inbox,
  settings: Settings,
};

export const dashboardPageTitles: Record<string, { title: string; subtitle: string }> = {
  "/softzeniq": { title: "Studio Overview", subtitle: "Live CMS telemetry & shortcuts" },
  "/softzeniq/projects": { title: "Projects", subtitle: "Portfolio showcase & case studies" },
  "/softzeniq/services": { title: "Services", subtitle: "Offerings & benefits management" },
  "/softzeniq/categories": { title: "Categories", subtitle: "Portfolio taxonomy labels" },
  "/softzeniq/testimonials": { title: "Testimonials", subtitle: "Client reviews & social proof" },
  "/softzeniq/pricing": { title: "Pricing Plans", subtitle: "Engagement tiers & deliverables" },
  "/softzeniq/stats": { title: "Hero Stats", subtitle: "Key agency impact numbers" },
  "/softzeniq/inquiries": { title: "Inquiries & Leads", subtitle: "Client briefs & newsletter emails" },
  "/softzeniq/settings": { title: "Site Settings", subtitle: "Brand logos & global favicon" },
};
