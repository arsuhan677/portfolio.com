"use client";

import { deleteCategory } from "@/app/actions/categories";
import {
  DashboardModal,
  DashboardPageHeader,
  DashboardSearchBar,
  DeleteActionButton,
} from "@/components/dashboard/DashboardUI";
import { Edit2, Tags } from "lucide-react";
import { useMemo, useState } from "react";
import CategoryForm from "./CategoryForm";

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export default function CategoriesDashboard({
  categories,
  loadError,
}: {
  categories: Category[];
  loadError?: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setEditingCategory(null), 200);
  };

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
    );
  }, [categories, searchQuery]);

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="Taxonomy"
        count={categories.length}
        title="Categories Dashboard"
        description="Manage filter categories used across your Work portfolio and project editor."
        actionLabel="Add New Category"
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
        placeholder="Search categories..."
      />

      <div className="rounded-2xl border border-[#e3e8f7] bg-white shadow-[0_12px_32px_-18px_rgba(20,28,90,0.12)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f7f9fe] border-b border-[#e8ecfa]">
              <tr>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                  Category Name
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                  Slug
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-right text-[#646c8a]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1fb]">
              {filteredCategories.map((cat) => (
                <tr
                  key={cat.id}
                  className="hover:bg-[#f8faff] transition-colors"
                >
                  <td className="p-4 sm:p-5">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="size-8 rounded-lg bg-[#eef2ff] border border-[#dce3ff] text-[#3b46ff] flex items-center justify-center">
                        <Tags className="size-4" />
                      </span>
                      <span className="font-semibold text-sm sm:text-base text-[#111536]">
                        {cat.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 sm:p-5 text-xs font-mono text-[#5c6380]">
                    {cat.slug}
                  </td>
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(cat)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#3b46ff] bg-[#eef2ff] hover:bg-[#e1e8ff] border border-[#dce3ff] transition-colors cursor-pointer"
                      >
                        <Edit2 className="size-3.5" />
                        <span>Edit</span>
                      </button>

                      <DeleteActionButton
                        itemName={cat.name}
                        compact
                        onDelete={() => deleteCategory(cat.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCategories.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-12 text-center">
                    <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
                      <Tags className="size-6" />
                    </div>
                    <h3 className="text-base font-semibold text-[#111536]">
                      No categories found
                    </h3>
                    <p className="text-xs text-[#646c8a] mt-1">
                      Add categories such as Web, SaaS, E-commerce, or Mobile.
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
        title={editingCategory ? "Edit Category" : "Add New Category"}
        maxWidth="max-w-md"
      >
        <CategoryForm
          initialData={editingCategory || undefined}
          onClose={handleCloseModal}
        />
      </DashboardModal>
    </div>
  );
}
