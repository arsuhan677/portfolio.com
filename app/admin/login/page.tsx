import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/utils/supabase/server";
import Image from "next/image";
import { redirect } from "next/navigation";
import LogoIcon from "../../../public/images/logo.png";

export default async function AdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const [{ message }, supabase] = await Promise.all([
    searchParams,
    createClient(),
  ]);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/admin/dashboard");
  }

  const signIn = async (formData: FormData) => {
    "use server";

    const email = ((formData.get("email") as string) || "").trim();
    const password = (formData.get("password") as string) || "";
    const client = await createClient();

    const { error } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      redirect("/admin/login?message=Could not authenticate user");
    }

    redirect("/admin/dashboard");
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-5 py-12"
      style={{
        background:
          "linear-gradient(160deg, #0b1038 0%, #1c2473 50%, #4e4ce4 100%)",
      }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-7 sm:p-9 shadow-[0_28px_70px_-14px_rgba(6,10,36,0.55)] border border-white/80 text-[#111536]">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#ebe3ff_48%,#b99eff_100%)] border border-[#e3ddff]">
            <Image
              src={LogoIcon}
              alt="SoftZeniq"
              width={24}
              height={24}
              className="size-5 object-contain"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#111536]">
              SoftZeniq Admin
            </h1>
            <p className="text-xs text-[#5c6380]">
              Sign in to access protected CMS tools
            </p>
          </div>
        </div>

        <form className="space-y-4" action={signIn}>
          <div>
            <Label htmlFor="email" className="text-xs font-semibold text-[#2a3154]">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="mt-1.5 bg-[#f4f6ff] border-[#dfe5fa]"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-xs font-semibold text-[#2a3154]">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              required
              className="mt-1.5 bg-[#f4f6ff] border-[#dfe5fa]"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white font-semibold"
          >
            Sign In
          </Button>

          {message && (
            <p className="mt-3 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700 text-center">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
