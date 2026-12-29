"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Plus, Search, Trash2, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export const dashboardInputClass =
  "w-full rounded-xl bg-[#f4f6ff] border border-[#dfe5fa] px-3.5 py-2.5 text-sm text-[#111536] placeholder:text-[#7a82a1] focus:outline-none focus:border-[#3b46ff] focus:bg-white focus:ring-3 focus:ring-[#3b46ff]/12 transition-all duration-150";

export const dashboardLabelClass =
  "block text-xs font-semibold text-[#2a3154] mb-1.5 tracking-[-0.01em]";

export function DashboardPageHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
  count,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  count?: number;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
      <div>
        {eyebrow && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ff] border border-[#dce3ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#3b46ff] mb-2">
            <span className="size-1.5 rounded-full bg-[#3b46ff]" />
            <span>{eyebrow}</span>
            {typeof count === "number" && (
              <span className="ml-0.5 text-[#5b6490]">· {count}</span>
            )}
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111536]">
          {title}
        </h1>
        <p className="text-sm text-[#5c6380] mt-1">{description}</p>
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="group inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#3b46ff] hover:bg-[#2f3aeb] text-white px-5 py-2.5 text-sm font-medium shadow-[0_12px_26px_-6px_rgba(59,70,255,0.45)] transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          <Plus className="size-4 transition-transform duration-200 group-hover:rotate-90" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

export function DashboardSearchBar({
  value,
  onChange,
  placeholder = "Search...",
  rightSlot,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
      <div className="relative w-full sm:max-w-xs">
        <Search className="size-4 text-[#7a82a1] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl bg-white border border-[#e3e8f7] pl-10 pr-4 py-2 text-sm text-[#111536] placeholder:text-[#7a82a1] focus:outline-none focus:border-[#3b46ff] focus:ring-3 focus:ring-[#3b46ff]/12 transition-all"
        />
      </div>
      {rightSlot && <div className="flex flex-wrap items-center gap-2">{rightSlot}</div>}
    </div>
  );
}

export function DashboardModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-xl",
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070a23]/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full ${maxWidth} rounded-3xl bg-white border border-[#e3e8fc] shadow-[0_28px_70px_-14px_rgba(12,16,52,0.36)] overflow-hidden flex flex-col max-h-[90vh]`}
          >
            <div className="px-6 py-4.5 border-b border-[#edf0fa] bg-[#f8f9fe] flex items-center justify-between gap-4 shrink-0">
              <div>
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111536]">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-xs text-[#646c8a] mt-0.5">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="size-8 rounded-full bg-white border border-[#e3e8fc] text-[#5c6380] hover:text-[#111536] hover:bg-[#f0f3ff] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function DeleteActionButton({
  itemName,
  onDelete,
  compact = false,
}: {
  itemName: string;
  onDelete: () => Promise<{ success: boolean; error?: string }>;
  compact?: boolean;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      const res = await onDelete();
      if (res.success) {
        toast.success(`Deleted "${itemName}"`);
        setConfirmOpen(false);
      } else {
        toast.error(res.error || `Could not delete "${itemName}".`);
      }
    } catch {
      toast.error(`Unexpected error while deleting "${itemName}".`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        aria-label={`Delete ${itemName}`}
        className={
          compact
            ? "inline-flex items-center justify-center size-8 rounded-lg text-rose-600 bg-rose-50/80 hover:bg-rose-100 border border-rose-200/70 transition-colors cursor-pointer"
            : "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 bg-rose-50/70 hover:bg-rose-100 border border-rose-200/60 transition-colors cursor-pointer"
        }
      >
        <Trash2 className="size-3.5" />
        {!compact && <span>Delete</span>}
      </button>

      <DashboardModal
        isOpen={confirmOpen}
        onClose={() => !deleting && setConfirmOpen(false)}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <div className="flex items-start gap-3.5">
          <div className="size-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="size-5" />
          </div>
          <div>
            <p className="text-sm text-[#111536] font-medium leading-relaxed">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-rose-600">&ldquo;{itemName}&rdquo;</span>?
            </p>
            <p className="text-xs text-[#646c8a] mt-1">
              This action removes the record from your database and cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={deleting}
            onClick={() => setConfirmOpen(false)}
            className="px-4 py-2 rounded-xl border border-[#dfe5fa] bg-white hover:bg-[#f4f6ff] text-xs font-semibold text-[#454b66] transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleConfirm}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete Permanently"}
          </button>
        </div>
      </DashboardModal>
    </>
  );
}

export function slugifyValue(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
