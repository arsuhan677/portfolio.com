"use client";

import { addPricingPlan, updatePricingPlan } from "@/app/actions/pricing";
import {
  dashboardInputClass,
  dashboardLabelClass,
} from "@/components/dashboard/DashboardUI";
import { Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  highlight: boolean;
  created_at: string;
};

interface PricingFormProps {
  initialData?: PricingPlan;
  onClose?: () => void;
}

export default function PricingForm({
  initialData,
  onClose,
}: PricingFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const [featuresList, setFeaturesList] = useState<string[]>(
    Array.isArray(initialData?.features) && initialData.features.length > 0
      ? initialData.features
      : ["Custom UI/UX design", "Responsive Next.js build", "Deployment & SEO"]
  );
  const [newFeature, setNewFeature] = useState("");

  const addFeatureItem = () => {
    const clean = newFeature.trim();
    if (!clean) return;
    setFeaturesList((prev) => [...prev, clean]);
    setNewFeature("");
  };

  const removeFeatureItem = (idx: number) => {
    setFeaturesList((prev) => prev.filter((_, i) => i !== idx));
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    formData.set("features", JSON.stringify(featuresList));

    try {
      const res = initialData
        ? await updatePricingPlan(initialData.id, formData)
        : await addPricingPlan(formData);

      if (!res.success) {
        toast.error(res.error || "Could not save pricing plan.");
      } else {
        toast.success(
          initialData
            ? "Pricing plan updated successfully!"
            : "Pricing plan added successfully!"
        );
        if (!initialData) {
          formRef.current?.reset();
          setFeaturesList([
            "Custom UI/UX design",
            "Responsive Next.js build",
            "Deployment & SEO",
          ]);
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
          <label className={dashboardLabelClass}>Plan Name*</label>
          <input
            name="name"
            required
            defaultValue={initialData?.name}
            className={dashboardInputClass}
            placeholder="e.g. Launch"
          />
        </div>

        <div>
          <label className={dashboardLabelClass}>CTA Button Text*</label>
          <input
            name="cta"
            required
            defaultValue={initialData?.cta || "Start Project"}
            className={dashboardInputClass}
            placeholder="e.g. Start Project"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={dashboardLabelClass}>Price*</label>
          <input
            name="price"
            required
            defaultValue={initialData?.price}
            className={dashboardInputClass}
            placeholder="e.g. $4.9k"
          />
        </div>

        <div>
          <label className={dashboardLabelClass}>Period (Optional)</label>
          <input
            name="period"
            defaultValue={initialData?.period}
            className={dashboardInputClass}
            placeholder="e.g. / project"
          />
        </div>
      </div>

      <div>
        <label className={dashboardLabelClass}>Description*</label>
        <input
          name="desc"
          required
          defaultValue={initialData?.desc}
          className={dashboardInputClass}
          placeholder="e.g. High-converting website or MVP launch package"
        />
      </div>

      {/* Interactive Features List Builder */}
      <div className="rounded-2xl border border-[#e3e8f7] bg-[#f8faff] p-4 space-y-3">
        <label className="block text-xs font-semibold text-[#111536]">
          Included Features ({featuresList.length})
        </label>

        <div className="flex gap-2">
          <input
            type="text"
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addFeatureItem();
              }
            }}
            className={dashboardInputClass}
            placeholder="Add a plan feature..."
          />
          <button
            type="button"
            onClick={addFeatureItem}
            className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-[#3b46ff] hover:bg-[#2f3aeb] text-white px-3.5 text-xs font-semibold cursor-pointer"
          >
            <Plus className="size-3.5" />
            Add
          </button>
        </div>

        <div className="space-y-1.5">
          {featuresList.map((feat, idx) => (
            <div
              key={`${idx}-${feat}`}
              className="flex items-center justify-between gap-2 rounded-xl bg-white border border-[#e3e8f7] px-3 py-2 text-xs text-[#111536]"
            >
              <input
                type="text"
                value={feat}
                onChange={(e) =>
                  setFeaturesList((prev) =>
                    prev.map((v, i) => (i === idx ? e.target.value : v))
                  )
                }
                className="flex-1 bg-transparent focus:outline-none text-xs text-[#111536]"
              />
              <button
                type="button"
                onClick={() => removeFeatureItem(idx)}
                aria-label="Remove feature"
                className="text-rose-500 hover:text-rose-700 p-0.5 cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <label
        htmlFor="highlight"
        className="flex items-center gap-3 rounded-xl border border-[#dfe5fa] bg-[#f4f6ff] px-4 py-3 cursor-pointer"
      >
        <input
          type="checkbox"
          name="highlight"
          id="highlight"
          defaultChecked={initialData ? initialData.highlight : false}
          className="size-4 rounded accent-[#3b46ff]"
        />
        <div>
          <div className="text-xs font-semibold text-[#111536]">
            Highlight Plan (&ldquo;Most popular&rdquo;)
          </div>
          <div className="text-[11px] text-[#646c8a]">
            Emphasizes this tier with primary cobalt styling.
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
          {loading ? "Saving..." : initialData ? "Update Plan" : "Add Plan"}
        </button>
      </div>
    </form>
  );
}
