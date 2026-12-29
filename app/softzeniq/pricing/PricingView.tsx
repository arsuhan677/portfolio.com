"use client";

import { deletePricingPlan } from "@/app/actions/pricing";
import {
  DashboardModal,
  DashboardPageHeader,
  DeleteActionButton,
} from "@/components/dashboard/DashboardUI";
import { BarChart3, Check, Edit2, Sparkles } from "lucide-react";
import { useState } from "react";
import PricingForm, { PricingPlan } from "./PricingForm";

export default function PricingView({
  plans,
  loadError,
}: {
  plans: PricingPlan[] | null;
  loadError?: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PricingPlan | null>(null);

  const handleEdit = (item: PricingPlan) => {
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

  const items = plans || [];

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="Engagements"
        count={items.length}
        title="Pricing Plans"
        description="Manage pricing packages and deliverables displayed on the Services page."
        actionLabel="Add Pricing Plan"
        onAction={handleAddNew}
      />

      {loadError && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-700">
          Database notice: {loadError}
        </div>
      )}

      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((p) => (
            <div
              key={p.id}
              className={`relative rounded-2xl p-6 flex flex-col justify-between border transition-shadow ${
                p.highlight
                  ? "border-[#3b46ff] bg-gradient-to-b from-[#eef2ff] via-white to-white shadow-[0_16px_40px_-18px_rgba(59,70,255,0.28)]"
                  : "border-[#e3e8f7] bg-white shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-[#111536]">
                    {p.name}
                  </h3>
                  {p.highlight ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#3b46ff] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                      <Sparkles className="size-3" />
                      Most Popular
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#f4f6ff] border border-[#e3e8f7] text-[#5c6380] px-2.5 py-0.5 text-[11px] font-medium">
                      Standard
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-[-0.03em] text-[#111536]">
                    {p.price}
                  </span>
                  {p.period && (
                    <span className="text-xs font-medium text-[#646c8a]">
                      {p.period}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs text-[#5c6380] leading-relaxed">
                  {p.desc}
                </p>

                <ul className="mt-4 pt-4 border-t border-[#edf0fa] space-y-2">
                  {p.features?.map((f, idx) => (
                    <li
                      key={`${idx}-${f}`}
                      className="flex items-start gap-2 text-xs text-[#2a3154]"
                    >
                      <Check className="size-3.5 text-[#3b46ff] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#edf0fa] flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-[#646c8a]">
                  CTA: <strong className="text-[#111536]">{p.cta}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(p)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#3b46ff] bg-[#eef2ff] hover:bg-[#e1e8ff] border border-[#dce3ff] transition-colors cursor-pointer"
                  >
                    <Edit2 className="size-3.5" />
                    <span>Edit</span>
                  </button>
                  <DeleteActionButton
                    itemName={p.name}
                    compact
                    onDelete={() => deletePricingPlan(p.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e3e8f7] bg-white p-12 text-center shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)]">
          <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
            <BarChart3 className="size-6" />
          </div>
          <h3 className="text-base font-semibold text-[#111536]">
            No pricing plans configured
          </h3>
          <p className="text-xs text-[#646c8a] mt-1">
            Add pricing packages to display on the Services page.
          </p>
        </div>
      )}

      <DashboardModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? "Edit Pricing Plan" : "Add Pricing Plan"}
        maxWidth="max-w-xl"
      >
        <PricingForm
          initialData={editingItem || undefined}
          onClose={handleCloseModal}
        />
      </DashboardModal>
    </div>
  );
}
