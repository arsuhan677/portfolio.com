"use client";

import { addStat, deleteStat, updateStat } from "@/app/actions/stats";
import {
  DashboardModal,
  DashboardPageHeader,
  DeleteActionButton,
  dashboardInputClass,
  dashboardLabelClass,
} from "@/components/dashboard/DashboardUI";
import { Edit2, Plus, TrendingUp } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export type StatRecord = {
  id: string;
  label: string;
  value: string;
  display_order: number;
};

export default function StatsDashboard({
  stats,
  loadError,
}: {
  stats: StatRecord[];
  loadError?: string;
}) {
  const addFormRef = useRef<HTMLFormElement>(null);
  const [adding, setAdding] = useState(false);
  const [editingStat, setEditingStat] = useState<StatRecord | null>(null);
  const [updating, setUpdating] = useState(false);

  async function handleAdd(formData: FormData) {
    setAdding(true);
    try {
      const res = await addStat(formData);
      if (!res.success) {
        toast.error(res.error || "Could not add stat.");
      } else {
        toast.success("Stat added successfully!");
        addFormRef.current?.reset();
      }
    } finally {
      setAdding(false);
    }
  }

  async function handleUpdate(formData: FormData) {
    if (!editingStat) return;
    setUpdating(true);
    try {
      const res = await updateStat(editingStat.id, formData);
      if (!res.success) {
        toast.error(res.error || "Could not update stat.");
      } else {
        toast.success("Stat updated successfully!");
        setEditingStat(null);
      }
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="Agency Metrics"
        count={stats.length}
        title="Stats Manager"
        description="Add, edit, or reorder agency growth metrics stored in Supabase."
      />

      {loadError && (
        <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-700">
          Database notice: {loadError}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.45fr] items-start">
        {/* Left: Add New Stat Card */}
        <div className="rounded-2xl border border-[#e3e8f7] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)]">
          <h2 className="text-base font-semibold text-[#111536] mb-1">
            Add New Stat
          </h2>
          <p className="text-xs text-[#646c8a] mb-5">
            Create a concise metric pair such as &ldquo;120+ Projects shipped&rdquo;.
          </p>

          <form ref={addFormRef} action={handleAdd} className="space-y-4">
            <div>
              <label className={dashboardLabelClass}>Value*</label>
              <input
                type="text"
                name="value"
                required
                placeholder="e.g. 120+"
                className={dashboardInputClass}
              />
            </div>

            <div>
              <label className={dashboardLabelClass}>Label*</label>
              <input
                type="text"
                name="label"
                required
                placeholder="e.g. Projects shipped"
                className={dashboardInputClass}
              />
            </div>

            <div>
              <label className={dashboardLabelClass}>Display Order</label>
              <input
                type="number"
                name="display_order"
                defaultValue={stats.length + 1}
                className={dashboardInputClass}
              />
            </div>

            <button
              type="submit"
              disabled={adding}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#3b46ff] hover:bg-[#2f3aeb] text-white px-4 py-2.5 text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(59,70,255,0.45)] transition-all disabled:opacity-60 cursor-pointer"
            >
              <Plus className="size-4" />
              <span>{adding ? "Adding..." : "Add Stat"}</span>
            </button>
          </form>
        </div>

        {/* Right: Current Stats List with Working Edit & Delete */}
        <div className="space-y-3">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-[#e3e8f7] bg-white p-5 shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)] flex items-center justify-between gap-4 hover:border-[#cdd7ff] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="size-11 rounded-xl bg-[#eef2ff] border border-[#dce3ff] text-[#3b46ff] flex items-center justify-center font-bold text-xs shrink-0 tabular-nums">
                  #{stat.display_order}
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#111536] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#5c6380] truncate">
                    {stat.label}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingStat(stat)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#3b46ff] bg-[#eef2ff] hover:bg-[#e1e8ff] border border-[#dce3ff] transition-colors cursor-pointer"
                >
                  <Edit2 className="size-3.5" />
                  <span>Edit</span>
                </button>

                <DeleteActionButton
                  itemName={`${stat.value} ${stat.label}`}
                  compact
                  onDelete={() => deleteStat(stat.id)}
                />
              </div>
            </div>
          ))}

          {stats.length === 0 && (
            <div className="rounded-2xl border border-[#e3e8f7] bg-white p-12 text-center shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)]">
              <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
                <TrendingUp className="size-6" />
              </div>
              <h3 className="text-base font-semibold text-[#111536]">
                No stats added yet
              </h3>
              <p className="text-xs text-[#646c8a] mt-1">
                Use the form on the left to add your first agency metric.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Working Edit Stat Modal */}
      <DashboardModal
        isOpen={Boolean(editingStat)}
        onClose={() => !updating && setEditingStat(null)}
        title="Edit Stat"
        maxWidth="max-w-md"
      >
        {editingStat && (
          <form action={handleUpdate} className="space-y-4">
            <div>
              <label className={dashboardLabelClass}>Value*</label>
              <input
                type="text"
                name="value"
                required
                defaultValue={editingStat.value}
                className={dashboardInputClass}
              />
            </div>

            <div>
              <label className={dashboardLabelClass}>Label*</label>
              <input
                type="text"
                name="label"
                required
                defaultValue={editingStat.label}
                className={dashboardInputClass}
              />
            </div>

            <div>
              <label className={dashboardLabelClass}>Display Order</label>
              <input
                type="number"
                name="display_order"
                defaultValue={editingStat.display_order}
                className={dashboardInputClass}
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#edf0fa]">
              <button
                type="button"
                onClick={() => setEditingStat(null)}
                className="px-4 py-2.5 rounded-xl border border-[#dfe5fa] bg-white hover:bg-[#f4f6ff] text-xs font-semibold text-[#454b66] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updating}
                className="px-5 py-2.5 rounded-xl bg-[#3b46ff] hover:bg-[#2f3aeb] text-white text-xs font-semibold shadow-[0_10px_24px_-6px_rgba(59,70,255,0.45)] disabled:opacity-60 cursor-pointer"
              >
                {updating ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </form>
        )}
      </DashboardModal>
    </div>
  );
}
