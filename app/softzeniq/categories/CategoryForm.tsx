"use client";

import { addCategory, updateCategory } from "@/app/actions/categories";
import {
  dashboardInputClass,
  dashboardLabelClass,
  slugifyValue,
} from "@/components/dashboard/DashboardUI";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Category } from "./CategoriesDashboard";

interface CategoryFormProps {
  initialData?: Category;
  onClose?: () => void;
}

export default function CategoryForm({
  initialData,
  onClose,
}: CategoryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialData));

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugEdited) {
      setSlug(slugifyValue(val));
    }
  };

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      const res = initialData
        ? await updateCategory(initialData.id, formData)
        : await addCategory(formData);

      if (!res.success) {
        toast.error(res.error || "Could not save category.");
      } else {
        toast.success(
          initialData
            ? "Category updated successfully!"
            : "Category added successfully!"
        );
        if (!initialData) {
          formRef.current?.reset();
          setName("");
          setSlug("");
          setSlugEdited(false);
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
        <label className={dashboardLabelClass}>Category Name*</label>
        <input
          name="name"
          required
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          className={dashboardInputClass}
          placeholder="e.g. SaaS"
        />
      </div>

      <div>
        <label className={dashboardLabelClass}>Slug* (Unique)</label>
        <input
          name="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlugEdited(true);
            setSlug(e.target.value);
          }}
          className={dashboardInputClass}
          placeholder="e.g. saas"
        />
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
            ? "Update Category"
            : "Add Category"}
        </button>
      </div>
    </form>
  );
}
