"use client";

import { deleteService } from "@/app/actions/services";
import {
  DashboardModal,
  DashboardPageHeader,
  DashboardSearchBar,
  DeleteActionButton,
} from "@/components/dashboard/DashboardUI";
import { DynamicIcon } from "@/components/shared/DynamicIcon";
import { Briefcase, Edit2 } from "lucide-react";
import { useMemo, useState } from "react";
import ServiceForm from "./ServiceForm";

export type Service = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  icon_name: string;
  benefits: string[];
  status: string;
  display_order: number;
};

export default function ServicesDashboard({
  services,
  loadError,
}: {
  services: Service[];
  loadError?: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingService(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setEditingService(null), 200);
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      const matchesStatus = statusFilter === "all" || s.status === statusFilter;
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        (s.short_description || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [services, searchQuery, statusFilter]);

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="Offerings"
        count={services.length}
        title="Services Dashboard"
        description="Configure service cards, Lucide icons, benefits, and display ordering across the website."
        actionLabel="Add New Service"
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
        placeholder="Search services by title or slug..."
        rightSlot={
          (["all", "published", "draft"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                statusFilter === status
                  ? "bg-[#3b46ff] text-white"
                  : "bg-white border border-[#e3e8f7] text-[#5c6380] hover:text-[#111536]"
              }`}
            >
              {status}
            </button>
          ))
        }
      />

      <div className="rounded-2xl border border-[#e3e8f7] bg-white shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f7f9fe] border-b border-[#e8ecfa]">
              <tr>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                  Service
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a] hidden md:table-cell">
                  Slug
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a] hidden lg:table-cell">
                  Status
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a] hidden sm:table-cell">
                  Order
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-right text-[#646c8a]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1fb]">
              {filteredServices.map((service) => (
                <tr
                  key={service.id}
                  className="hover:bg-[#f8faff] transition-colors"
                >
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center gap-3.5">
                      <div className="size-10 rounded-xl bg-[#eef2ff] border border-[#dce3ff] flex items-center justify-center text-[#3b46ff] shrink-0">
                        <DynamicIcon name={service.icon_name} className="size-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm sm:text-base text-[#111536]">
                          {service.title}
                        </div>
                        <div className="text-xs text-[#646c8a] line-clamp-1 mt-0.5 max-w-md">
                          {service.short_description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 sm:p-5 text-xs font-mono text-[#5c6380] hidden md:table-cell">
                    /{service.slug}
                  </td>
                  <td className="p-4 sm:p-5 hidden lg:table-cell">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                        service.status === "published"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                          : "bg-amber-50 text-amber-700 border border-amber-200/70"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          service.status === "published"
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                      />
                      {service.status}
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-xs font-semibold tabular-nums text-[#5c6380] hidden sm:table-cell">
                    #{service.display_order}
                  </td>
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(service)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#3b46ff] bg-[#eef2ff] hover:bg-[#e1e8ff] border border-[#dce3ff] transition-colors cursor-pointer"
                      >
                        <Edit2 className="size-3.5" />
                        <span>Edit</span>
                      </button>

                      <DeleteActionButton
                        itemName={service.title}
                        compact
                        onDelete={() => deleteService(service.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {filteredServices.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center">
                    <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
                      <Briefcase className="size-6" />
                    </div>
                    <h3 className="text-base font-semibold text-[#111536]">
                      No services found
                    </h3>
                    <p className="text-xs text-[#646c8a] mt-1">
                      Add your first service to populate your Services page.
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
        title={editingService ? "Edit Service" : "Add New Service"}
        subtitle="Use the visual icon picker and interactive benefits builder."
        maxWidth="max-w-2xl"
      >
        <ServiceForm
          initialData={editingService || undefined}
          onClose={handleCloseModal}
        />
      </DashboardModal>
    </div>
  );
}
