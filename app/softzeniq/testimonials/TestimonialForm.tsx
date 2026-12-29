"use client";

import { addTestimonial, updateTestimonial } from "@/app/actions/testimonials";
import {
  dashboardInputClass,
  dashboardLabelClass,
} from "@/components/dashboard/DashboardUI";
import { Star } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  created_at: string;
};

interface TestimonialFormProps {
  initialData?: Testimonial;
  onClose?: () => void;
}

export default function TestimonialForm({
  initialData,
  onClose,
}: TestimonialFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(initialData?.rating || 5);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    formData.set("rating", String(rating));

    try {
      const res = initialData
        ? await updateTestimonial(initialData.id, formData)
        : await addTestimonial(formData);

      if (!res.success) {
        toast.error(res.error || "Could not save testimonial.");
      } else {
        toast.success(
          initialData
            ? "Testimonial updated successfully!"
            : "Testimonial added successfully!"
        );
        if (!initialData) {
          formRef.current?.reset();
          setRating(5);
        }
        onClose?.();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-4">
      <div>
        <label className={dashboardLabelClass}>Client Name*</label>
        <input
          name="name"
          required
          defaultValue={initialData?.name}
          className={dashboardInputClass}
          placeholder="e.g. Maya Chen"
        />
      </div>

      <div>
        <label className={dashboardLabelClass}>Company / Role*</label>
        <input
          name="role"
          required
          defaultValue={initialData?.role}
          className={dashboardInputClass}
          placeholder="e.g. CEO, Lumen AI"
        />
      </div>

      <div>
        <label className={dashboardLabelClass}>Client Quote*</label>
        <textarea
          name="quote"
          required
          defaultValue={initialData?.quote}
          rows={4}
          className={dashboardInputClass}
          placeholder="e.g. SoftZeniq shipped our SaaS MVP in 4 weeks..."
        />
      </div>

      <div>
        <label className={dashboardLabelClass}>Star Rating ({rating}/5)</label>
        <input type="hidden" name="rating" value={rating} />
        <div className="flex items-center gap-1.5 rounded-xl border border-[#dfe5fa] bg-[#f4f6ff] px-3.5 py-2.5 w-fit">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`Set rating to ${star}`}
              className="p-0.5 transition-transform hover:scale-110 cursor-pointer"
            >
              <Star
                className={`size-5 ${
                  star <= rating
                    ? "fill-amber-400 text-amber-400"
                    : "text-[#c3cadf]"
                }`}
              />
            </button>
          ))}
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
            ? "Update Testimonial"
            : "Add Testimonial"}
        </button>
      </div>
    </form>
  );
}
