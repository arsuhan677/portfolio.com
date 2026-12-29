"use client";

import { addService, updateService } from "@/app/actions/services";
import {
  dashboardInputClass,
  dashboardLabelClass,
  slugifyValue,
} from "@/components/dashboard/DashboardUI";
import { DynamicIcon } from "@/components/shared/DynamicIcon";
import { Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Service } from "./ServicesDashboard";

interface ServiceFormProps {
  initialData?: Service;
  onClose?: () => void;
}

const iconPresets = [
  "Code2",
  "Cpu",
  "Smartphone",
  "Rocket",
  "Palette",
  "ShoppingCart",
  "Search",
  "Megaphone",
  "Globe",
  "Database",
  "Layers",
  "Zap",
  "ShieldCheck",
  "Sparkles",
  "TrendingUp",
];

export default function ServiceForm({ initialData, onClose }: ServiceFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialData));
  const [iconName, setIconName] = useState(initialData?.icon_name || "Code2");

  const [benefitsList, setBenefitsList] = useState<string[]>(
    Array.isArray(initialData?.benefits) && initialData.benefits.length > 0
      ? initialData.benefits
      : ["Fast delivery", "Modern scalable architecture"]
  );
  const [newBenefit, setNewBenefit] = useState("");

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(slugifyValue(val));
    }
  };

  const addBenefitItem = () => {
    const clean = newBenefit.trim();
    if (!clean) return;
    setBenefitsList((prev) => [...prev, clean]);
    setNewBenefit("");
  };

  const removeBenefitItem = (idx: number) => {
    setBenefitsList((prev) => prev.filter((_, i) => i !== idx));
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    formData.set("benefits", JSON.stringify(benefitsList));
    formData.set("icon_name", iconName);

    try {
      const res = initialData
        ? await updateService(initialData.id, formData)
        : await addService(formData);

      if (!res.success) {
        toast.error(res.error || "Could not save service.");
      } else {
        toast.success(
          initialData
            ? "Service updated successfully!"
            : "Service added successfully!"
        );
        if (!initialData) {
          formRef.current?.reset();
          setTitle("");
          setSlug("");
          setSlugEdited(false);
          setBenefitsList(["Fast delivery", "Modern scalable architecture"]);
        }
        onClose?.();
      }
    } finally {
      setLoading(false);
    }
  }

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
            placeholder="e.g. Web Development"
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
            placeholder="e.g. web"
          />
        </div>
      </div>

      {/* Visual Icon Picker */}
      <div className="rounded-2xl border border-[#e3e8f7] bg-[#f8faff] p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <label className="text-xs font-semibold text-[#111536]">
            Service Icon (Lucide Name)
          </label>
          <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#dce3ff] px-2.5 py-1 text-xs font-medium text-[#3b46ff]">
            <DynamicIcon name={iconName} className="size-4" />
            <span>{iconName}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {iconPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setIconName(preset)}
              title={preset}
              className={`size-8 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                iconName === preset
                  ? "bg-[#3b46ff] border-[#3b46ff] text-white shadow-xs"
                  : "bg-white border-[#dfe5fa] text-[#454b66] hover:border-[#3b46ff]"
              }`}
            >
              <DynamicIcon name={preset} className="size-4" />
            </button>
          ))}
        </div>

        <input
          name="icon_name"
          required
          value={iconName}
          onChange={(e) => setIconName(e.target.value)}
          className={dashboardInputClass}
          placeholder="Or type any Lucide icon name (e.g. Code2)"
        />
      </div>

      <div>
        <label className={dashboardLabelClass}>Short Description*</label>
        <input
          name="short_description"
          required
          defaultValue={initialData?.short_description}
          className={dashboardInputClass}
          placeholder="Short 1-2 line summary shown on cards..."
        />
      </div>

      <div>
        <label className={dashboardLabelClass}>Full Description*</label>
        <textarea
          name="description"
          required
          defaultValue={initialData?.description}
          rows={3}
          className={dashboardInputClass}
          placeholder="Detailed service overview..."
        />
      </div>

      {/* Interactive Benefits Builder */}
      <div className="rounded-2xl border border-[#e3e8f7] bg-[#f8faff] p-4 space-y-3">
        <label className="block text-xs font-semibold text-[#111536]">
          Key Deliverables / Benefits ({benefitsList.length})
        </label>

        <div className="flex gap-2">
          <input
            type="text"
            value={newBenefit}
            onChange={(e) => setNewBenefit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addBenefitItem();
              }
            }}
            className={dashboardInputClass}
            placeholder="Type a benefit and press Add..."
          />
          <button
            type="button"
            onClick={addBenefitItem}
            className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-[#3b46ff] hover:bg-[#2f3aeb] text-white px-3.5 text-xs font-semibold cursor-pointer"
          >
            <Plus className="size-3.5" />
            Add
          </button>
        </div>

        <div className="space-y-1.5">
          {benefitsList.map((item, idx) => (
            <div
              key={`${idx}-${item}`}
              className="flex items-center justify-between gap-2 rounded-xl bg-white border border-[#e3e8f7] px-3 py-2 text-xs text-[#111536]"
            >
              <input
                type="text"
                value={item}
                onChange={(e) =>
                  setBenefitsList((prev) =>
                    prev.map((v, i) => (i === idx ? e.target.value : v))
                  )
                }
                className="flex-1 bg-transparent focus:outline-none text-xs text-[#111536]"
              />
              <button
                type="button"
                onClick={() => removeBenefitItem(idx)}
                aria-label="Remove benefit"
                className="text-rose-500 hover:text-rose-700 p-0.5 cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={dashboardLabelClass}>Status</label>
          <select
            name="status"
            defaultValue={initialData?.status || "published"}
            className={dashboardInputClass}
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div>
          <label className={dashboardLabelClass}>Display Order</label>
          <input
            type="number"
            name="display_order"
            defaultValue={initialData?.display_order ?? 0}
            className={dashboardInputClass}
          />
        </div>
      </div>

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
            ? "Update Service"
            : "Add Service"}
        </button>
      </div>
    </form>
  );
}
