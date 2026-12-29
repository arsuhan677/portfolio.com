"use client";

import {
  deleteInquiry,
  deleteSubscriber,
  updateInquiryStatus,
} from "@/app/actions/leads";
import {
  DashboardPageHeader,
  DashboardSearchBar,
  DeleteActionButton,
} from "@/components/dashboard/DashboardUI";
import { CheckCircle2, Inbox, Mail } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

export type InquiryRow = {
  id: string;
  name: string;
  email: string;
  project_type: string;
  budget: string | null;
  message: string;
  status: string;
  created_at: string;
};

export type SubscriberRow = {
  id: string;
  email: string;
  created_at: string;
};

export default function InquiriesView({
  inquiries,
  subscribers,
  loadError,
}: {
  inquiries: InquiryRow[];
  subscribers: SubscriberRow[];
  loadError?: string;
}) {
  const [activeTab, setActiveTab] = useState<"inquiries" | "subscribers">("inquiries");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.project_type.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, searchQuery, statusFilter]);

  const filteredSubscribers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return subscribers;
    return subscribers.filter((s) => s.email.toLowerCase().includes(q));
  }, [subscribers, searchQuery]);

  async function handleStatusChange(
    id: string,
    nextStatus: "new" | "contacted" | "archived"
  ) {
    setUpdatingId(id);
    try {
      const res = await updateInquiryStatus(id, nextStatus);
      if (res.success) {
        toast.success(`Inquiry marked as ${nextStatus}`);
      } else {
        toast.error(res.error || "Could not update status.");
      }
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="CRM & Leads"
        count={inquiries.length + subscribers.length}
        title="Inquiries & Subscribers"
        description="Review contact form briefs and newsletter signups submitted from your public website."
      />

      {loadError && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-800">
          <strong className="font-semibold">Database Notice:</strong>{" "}
          {loadError}. Make sure the migration{" "}
          <code className="font-mono bg-white/80 px-1.5 py-0.5 rounded">
            supabase/migrations/20261126000000_create_leads_tables.sql
          </code>{" "}
          has been applied and you are signed in if strict RLS policies are active.
        </div>
      )}

      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() => setActiveTab("inquiries")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            activeTab === "inquiries"
              ? "bg-[#3b46ff] text-white shadow-[0_8px_20px_-6px_rgba(59,70,255,0.45)]"
              : "bg-white border border-[#e3e8f7] text-[#5c6380] hover:text-[#111536]"
          }`}
        >
          <Inbox className="size-4" />
          <span>Inquiries ({inquiries.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("subscribers")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            activeTab === "subscribers"
              ? "bg-[#3b46ff] text-white shadow-[0_8px_20px_-6px_rgba(59,70,255,0.45)]"
              : "bg-white border border-[#e3e8f7] text-[#5c6380] hover:text-[#111536]"
          }`}
        >
          <Mail className="size-4" />
          <span>Newsletter Subscribers ({subscribers.length})</span>
        </button>
      </div>

      <DashboardSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder={
          activeTab === "inquiries"
            ? "Search inquiries by name, email, or message..."
            : "Search subscriber emails..."
        }
        rightSlot={
          activeTab === "inquiries" &&
          ["all", "new", "contacted", "archived"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                statusFilter === st
                  ? "bg-[#111536] text-white"
                  : "bg-white border border-[#e3e8f7] text-[#5c6380] hover:text-[#111536]"
              }`}
            >
              {st}
            </button>
          ))
        }
      />

      {activeTab === "inquiries" ? (
        <div className="space-y-4">
          {filteredInquiries.map((inq) => (
            <div
              key={inq.id}
              className="rounded-2xl border border-[#e3e8f7] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-base text-[#111536]">
                    {inq.name}
                  </span>
                  <span className="rounded-full bg-[#eef2ff] border border-[#dce3ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#3b46ff]">
                    {inq.project_type}
                  </span>
                  {inq.budget && (
                    <span className="rounded-full bg-[#f4f6ff] border border-[#e3e8f7] px-2.5 py-0.5 text-[11px] font-medium text-[#5c6380]">
                      {inq.budget}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#646c8a]">
                  <a
                    href={`mailto:${inq.email}`}
                    className="text-[#3b46ff] hover:underline font-medium"
                  >
                    {inq.email}
                  </a>
                  <span>•</span>
                  <span>
                    {new Date(inq.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <p className="text-sm text-[#323959] leading-relaxed pt-1">
                  {inq.message}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  aria-label="Inquiry status"
                  disabled={updatingId === inq.id}
                  value={inq.status}
                  onChange={(e) =>
                    handleStatusChange(
                      inq.id,
                      e.target.value as "new" | "contacted" | "archived"
                    )
                  }
                  className="rounded-xl border border-[#dfe5fa] bg-[#f4f6ff] px-3 py-1.5 text-xs font-semibold text-[#111536] focus:outline-none focus:border-[#3b46ff] cursor-pointer"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="archived">Archived</option>
                </select>

                <DeleteActionButton
                  itemName={`Inquiry from ${inq.name}`}
                  compact
                  onDelete={() => deleteInquiry(inq.id)}
                />
              </div>
            </div>
          ))}

          {filteredInquiries.length === 0 && (
            <div className="rounded-2xl border border-[#e3e8f7] bg-white p-12 text-center shadow-[0_10px_28px_-18px_rgba(20,28,90,0.12)]">
              <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
                <CheckCircle2 className="size-6" />
              </div>
              <h3 className="text-base font-semibold text-[#111536]">
                No inquiries found
              </h3>
              <p className="text-xs text-[#646c8a] mt-1">
                Messages submitted on your Contact page will appear here.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e3e8f7] bg-white shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#f7f9fe] border-b border-[#e8ecfa]">
                <tr>
                  <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                    Email Address
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                    Subscribed Date
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-right text-[#646c8a]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef1fb]">
                {filteredSubscribers.map((sub) => (
                  <tr key={sub.id} className="hover:bg-[#f8faff]">
                    <td className="p-4 sm:p-5 font-medium text-[#111536]">
                      {sub.email}
                    </td>
                    <td className="p-4 sm:p-5 text-xs text-[#646c8a]">
                      {new Date(sub.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-4 sm:p-5 text-right">
                      <DeleteActionButton
                        itemName={sub.email}
                        compact
                        onDelete={() => deleteSubscriber(sub.id)}
                      />
                    </td>
                  </tr>
                ))}

                {filteredSubscribers.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-12 text-center text-xs text-[#646c8a]">
                      No newsletter subscribers found yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
