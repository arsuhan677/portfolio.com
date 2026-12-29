"use client";

import { deleteTestimonial } from "@/app/actions/testimonials";
import {
  DashboardModal,
  DashboardPageHeader,
  DashboardSearchBar,
  DeleteActionButton,
} from "@/components/dashboard/DashboardUI";
import { Edit2, Star } from "lucide-react";
import { useMemo, useState } from "react";
import TestimonialForm, { Testimonial } from "./TestimonialForm";

export default function TestimonialView({
  testimonials,
  loadError,
}: {
  testimonials: Testimonial[] | null;
  loadError?: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Testimonial | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleEdit = (item: Testimonial) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setEditingItem(null), 200);
  };

  const filtered = useMemo(() => {
    const list = testimonials || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.quote.toLowerCase().includes(q)
    );
  }, [testimonials, searchQuery]);

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="Social Proof"
        count={testimonials?.length || 0}
        title="Client Testimonials"
        description="Curate customer reviews displayed inside your dotted-grid testimonial cards."
        actionLabel="Add Testimonial"
        onAction={handleAddNew}
      />

      {loadError && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-700">
          Database notice: {loadError}
        </div>
      )}

      <DashboardSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search by client, role, or quote..."
      />

      <div className="rounded-2xl border border-[#e3e8f7] bg-white shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f7f9fe] border-b border-[#e8ecfa]">
              <tr>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                  Client
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                  Quote
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a] whitespace-nowrap">
                  Rating
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-right text-[#646c8a]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1fb]">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-[#f8faff] transition-colors"
                >
                  <td className="p-4 sm:p-5 whitespace-nowrap">
                    <div className="font-semibold text-sm sm:text-base text-[#111536]">
                      {t.name}
                    </div>
                    <div className="text-xs text-[#646c8a] mt-0.5">
                      {t.role}
                    </div>
                  </td>
                  <td className="p-4 sm:p-5">
                    <p className="line-clamp-2 text-xs sm:text-sm text-[#454b66] max-w-xl">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </td>
                  <td className="p-4 sm:p-5">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: Math.min(5, Math.max(1, t.rating || 5)) }).map((_, j) => (
                        <Star key={j} className="size-4 fill-amber-400" />
                      ))}
                    </div>
                  </td>
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(t)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#3b46ff] bg-[#eef2ff] hover:bg-[#e1e8ff] border border-[#dce3ff] transition-colors cursor-pointer"
                      >
                        <Edit2 className="size-3.5" />
                        <span>Edit</span>
                      </button>

                      <DeleteActionButton
                        itemName={t.name}
                        compact
                        onDelete={() => deleteTestimonial(t.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center">
                    <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
                      <Star className="size-6" />
                    </div>
                    <h3 className="text-base font-semibold text-[#111536]">
                      No testimonials found
                    </h3>
                    <p className="text-xs text-[#646c8a] mt-1">
                      Add client feedback to highlight on the Home page.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DashboardModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? "Edit Testimonial" : "Add Testimonial"}
        maxWidth="max-w-lg"
      >
        <TestimonialForm
          initialData={editingItem || undefined}
          onClose={handleCloseModal}
        />
      </DashboardModal>
    </div>
  );
}
