"use client";

import { updateSettings } from "@/app/actions/settings";
import {
  DashboardPageHeader,
  dashboardInputClass,
} from "@/components/dashboard/DashboardUI";
import { RotateCcw, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export type SiteSettings = {
  header_logo: string | null;
  footer_logo: string | null;
  favicon: string | null;
};

const MAX_DATA_URL_BYTES = 700 * 1024;

export default function SettingsForm({
  initialData,
  loadError,
}: {
  initialData?: SiteSettings;
  loadError?: string;
}) {
  const [loading, setLoading] = useState(false);

  const [logoValue, setLogoValue] = useState(initialData?.header_logo || "");
  const [faviconValue, setFaviconValue] = useState(initialData?.favicon || "");

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string>>,
    label: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_DATA_URL_BYTES) {
      toast.error(
        `${label} is larger than 700 KB. Please choose a smaller PNG/SVG or paste an image URL.`
      );
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setter(reader.result as string);
      toast.success(`${label} loaded for preview. Save to publish.`);
    };
    reader.readAsDataURL(file);
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      formData.set("header_logo", logoValue);
      formData.set("footer_logo", logoValue);
      formData.set("favicon", faviconValue);

      const res = await updateSettings(formData);
      if (!res.success) {
        toast.error(res.error || "Could not save settings.");
      } else {
        toast.success("Site settings saved and revalidated!");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <DashboardPageHeader
        eyebrow="Branding"
        title="Global Site Settings"
        description="Configure optional custom logo assets and browser favicon. Leave empty to use built-in SoftZeniq branding."
      />

      {loadError && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-700">
          Database notice: {loadError}
        </div>
      )}

      <div className="rounded-3xl border border-[#e3e8f7] bg-white p-6 sm:p-8 max-w-3xl shadow-[0_14px_38px_-18px_rgba(20,28,90,0.12)]">
        <form action={handleSubmit} className="space-y-8">
          {/* Universal Logo */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm font-semibold text-[#111536]">
                Website Brand Logo (Header &amp; Footer)
              </label>
              {logoValue && (
                <button
                  type="button"
                  onClick={() => setLogoValue("")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                >
                  <RotateCcw className="size-3" />
                  Reset to default
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="flex-1 w-full space-y-2.5">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, setLogoValue, "Logo")}
                  className="w-full rounded-xl bg-[#f4f6ff] border border-[#dfe5fa] px-3.5 py-2.5 text-xs text-[#454b66] file:mr-4 file:py-1.5 file:px-3.5 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#eef2ff] file:text-[#3b46ff] hover:file:bg-[#e1e8ff] cursor-pointer"
                />
                <input
                  type="text"
                  value={logoValue}
                  onChange={(e) => setLogoValue(e.target.value)}
                  placeholder="Or paste logo image URL (max 700 KB if uploaded)"
                  className={dashboardInputClass}
                />
              </div>

              {logoValue && (
                <div className="h-20 w-36 rounded-2xl bg-[#f4f6ff] border border-[#dfe5fa] shrink-0 flex items-center justify-center p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoValue}
                    alt="Logo Preview"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Favicon */}
          <div className="space-y-3 pt-6 border-t border-[#edf0fa]">
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm font-semibold text-[#111536]">
                Favicon (Browser Tab Icon)
              </label>
              {faviconValue && (
                <button
                  type="button"
                  onClick={() => setFaviconValue("")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                >
                  <RotateCcw className="size-3" />
                  Reset to default
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="flex-1 w-full space-y-2.5">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    handleFileChange(e, setFaviconValue, "Favicon")
                  }
                  className="w-full rounded-xl bg-[#f4f6ff] border border-[#dfe5fa] px-3.5 py-2.5 text-xs text-[#454b66] file:mr-4 file:py-1.5 file:px-3.5 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#eef2ff] file:text-[#3b46ff] hover:file:bg-[#e1e8ff] cursor-pointer"
                />
                <input
                  type="text"
                  value={faviconValue}
                  onChange={(e) => setFaviconValue(e.target.value)}
                  placeholder="Or paste favicon URL (e.g. /favicon.ico)"
                  className={dashboardInputClass}
                />
              </div>

              {faviconValue && (
                <div className="h-20 w-20 rounded-2xl bg-[#f4f6ff] border border-[#dfe5fa] shrink-0 flex items-center justify-center p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={faviconValue}
                    alt="Favicon Preview"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-[#edf0fa] flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white text-sm font-semibold shadow-[0_12px_28px_-6px_rgba(59,70,255,0.45)] transition-all disabled:opacity-60 cursor-pointer"
            >
              <Save className="size-4" />
              <span>{loading ? "Saving..." : "Save Global Settings"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
