import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/utils/supabase/server";
import { ArrowUpRight, Briefcase, FolderGit2, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const supabase = await createClient();

  const [{ count: servicesCount }, { count: projectsCount }] = await Promise.all([
    supabase.from("services").select("*", { count: "exact", head: true }),
    supabase.from("projects").select("*", { count: "exact", head: true }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <Link
          href="/softzeniq"
          className="inline-flex items-center gap-2 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white px-4 py-2 text-xs font-semibold transition-colors"
        >
          <LayoutDashboard className="size-4" />
          <span>Open Full Studio CMS</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-zinc-900 border-zinc-800 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-300">
              Total Services
            </CardTitle>
            <Briefcase className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{servicesCount || 0}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-300">
              Total Projects
            </CardTitle>
            <FolderGit2 className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectsCount || 0}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
