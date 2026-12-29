"use client";

import { addProject, updateProject } from "@/app/actions/projects";
import {
  dashboardInputClass,
  dashboardLabelClass,
  slugifyValue,
} from "@/components/dashboard/DashboardUI";
import { Project } from "@/data/Project";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";

type CategoryRecord = {
  id: string;
  name: string;
};

interface ProjectFormProps {
  initialData?: Project;
  onClose?: () => void;
  categories: CategoryRecord[];
}

const gradientPresets = [
  {
    name: "Royal Cobalt",
    value: "linear-gradient(135deg, #2b329d, #4e4ce4)",
  },
  {
    name: "Electric Violet",
    value: "linear-gradient(135deg, #5250e6, #908afe)",
  },
  {
    name: "Deep Ocean",
    value: "linear-gradient(135deg, #0b1038, #2e36a6)",
  },
  {
    name: "Crimson Orchid",
    value: "linear-gradient(135deg, #4f46e5, #ec4899)",
  },
];

export default function ProjectForm({
  initialData,
  onClose,
  categories,
}: ProjectFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialData));
  const [gradient, setGradient] = useState(
    initialData?.gradient || gradientPresets[0].value
  );
  const [imageUrl, setImageUrl] = useState(initialData?.image_url || "");
  const [localPreview, setLocalPreview] = useState<string | null>(null);

  const categoryOptions = useMemo(() => {
    const names = categories.map((c) => c.name);
    if (initialData?.category && !names.includes(initialData.category)) {
      names.unshift(initialData.category);
    }
    if (names.length === 0) {
      return ["Web", "SaaS", "E-commerce", "Mobile"];
    }
    return names;
  }, [categories, initialData]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(slugifyValue(val));
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setLocalPreview(null);
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setLocalPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      const res = initialData
        ? await updateProject(initialData.id, formData)
        : await addProject(formData);

      if (!res.success) {
        toast.error(res.error || "Could not save project.");
      } else {
        toast.success(
          initialData
            ? "Project updated successfully!"
            : "Project added successfully!"
        );
        if (!initialData) {
          formRef.current?.reset();
          setTitle("");
          setSlug("");
          setSlugEdited(false);
          setImageUrl("");
          setLocalPreview(null);
        }
        onClose?.();
      }
    } finally {
      setLoading(false);
    }
  }

  const activePreview = localPreview || imageUrl;

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={dashboardLabelClass}>Title*</label>
          <input
            name="title"
            required
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className={dashboardInputClass}
            placeholder="e.g. Dream Vision"
          />
        </div>

        <div>
          <label className={dashboardLabelClass}>Slug* (Unique URL ID)</label>
          <input
            name="slug"
            required
            value={slug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value);
            }}
            className={dashboardInputClass}
            placeholder="e.g. dream-vision"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={dashboardLabelClass}>Category*</label>
          <select
            name="category"
            required
            defaultValue={initialData?.category || categoryOptions[0]}
            className={dashboardInputClass}
          >
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={dashboardLabelClass}>Client Name*</label>
          <input
            name="client"
            required
            defaultValue={initialData?.client}
            className={dashboardInputClass}
            placeholder="e.g. Dream Vision"
          />
        </div>
      </div>

      <div>
        <label className={dashboardLabelClass}>Summary*</label>
        <input
          name="summary"
          required
          defaultValue={initialData?.summary}
          className={dashboardInputClass}
          placeholder="e.g. Digital commerce & inventory platform"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={dashboardLabelClass}>Key Outcome / Result*</label>
          <input
            name="result"
            required
            defaultValue={initialData?.result}
            className={dashboardInputClass}
            placeholder="e.g. +312% trial-to-paid conversion"
          />
        </div>

        <div>
          <label className={dashboardLabelClass}>Tags (Comma separated)</label>
          <input
            name="tags"
            defaultValue={initialData?.tags?.join(", ")}
            className={dashboardInputClass}
            placeholder="e.g. Next.js, Tailwind, Supabase"
          />
        </div>
      </div>

      <div>
        <label className={dashboardLabelClass}>Live Project URL (Optional)</label>
        <input
          type="url"
          name="link"
          defaultValue={initialData?.link || ""}
          className={dashboardInputClass}
          placeholder="https://example.com"
        />
      </div>

      <div className="rounded-2xl border border-[#e3e8f7] bg-[#f8faff] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#111536]">
              Cover Preview Artwork
            </div>
            <p className="text-[11px] text-[#646c8a]">
              Upload an image or paste a direct URL; fallback uses gradient.
            </p>
          </div>
          <div
            className="h-14 w-24 rounded-xl overflow-hidden border border-[#dce3ff] shrink-0"
            style={{ background: gradient }}
          >
            {activePreview && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={activePreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={dashboardLabelClass}>Upload Image File</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageFileChange}
              className="w-full rounded-xl bg-white border border-[#dfe5fa] px-3 py-2 text-xs text-[#454b66] file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#eef2ff] file:text-[#3b46ff] hover:file:bg-[#e1e8ff] cursor-pointer"
            />
          </div>
          <div>
            <label className={dashboardLabelClass}>Or Direct Image URL</label>
            <input
              type="url"
              name="image_url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className={dashboardInputClass}
              placeholder="https://..."
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-[#2a3154]">
              Fallback CSS Gradient
            </label>
            <div className="flex items-center gap-1.5">
              {gradientPresets.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  title={preset.name}
                  onClick={() => setGradient(preset.value)}
                  className={`size-5 rounded-full border cursor-pointer transition-transform hover:scale-110 ${
                    gradient === preset.value
                      ? "border-[#111536] ring-2 ring-[#3b46ff]/30"
                      : "border-white"
                  }`}
                  style={{ background: preset.value }}
                />
              ))}
            </div>
          </div>
          <input
            name="gradient"
            required
            value={gradient}
            onChange={(e) => setGradient(e.target.value)}
            className={dashboardInputClass}
          />
        </div>
      </div>

      <label
        htmlFor="show_on_home"
        className="flex items-center gap-3 rounded-xl border border-[#dfe5fa] bg-[#f4f6ff] px-4 py-3 cursor-pointer"
      >
        <input
          type="checkbox"
          name="show_on_home"
          id="show_on_home"
          defaultChecked={initialData ? initialData.show_on_home : false}
          className="size-4 rounded accent-[#3b46ff]"
        />
        <div>
          <div className="text-xs font-semibold text-[#111536]">
            Feature on Home Page
          </div>
          <div className="text-[11px] text-[#646c8a]">
            Displays this project inside the sticky horizontal carousel.
          </div>
        </div>
      </label>

      <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#edf0fa]">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-[#dfe5fa] bg-white hover:bg-[#f4f6ff] text-xs font-semibold text-[#454b66] transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-[#3b46ff] hover:bg-[#2f3aeb] text-white text-xs font-semibold shadow-[0_10px_24px_-6px_rgba(59,70,255,0.45)] transition-all disabled:opacity-60 cursor-pointer"
        >
          {loading
            ? "Saving..."
            : initialData
            ? "Update Project"
            : "Add Project"}
        </button>
      </div>
    </form>
  );
}
