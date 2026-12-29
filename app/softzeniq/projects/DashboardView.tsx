"use client";

import { deleteProject } from "@/app/actions/projects";
import {
  DashboardModal,
  DashboardPageHeader,
  DashboardSearchBar,
  DeleteActionButton,
} from "@/components/dashboard/DashboardUI";
import { Project } from "@/data/Project";
import { Edit2, ExternalLink, FolderKanban } from "lucide-react";
import { useMemo, useState } from "react";
import ProjectForm from "./ProjectForm";

type CategoryRecord = {
  id: string;
  name: string;
  slug?: string;
};

export default function DashboardView({
  projects,
  categories,
  loadError,
}: {
  projects: Project[] | null;
  categories: CategoryRecord[];
  loadError?: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setEditingProject(null), 200);
  };

  const categoryFilterOptions = useMemo(() => {
    const set = new Set<string>(["All"]);
    categories.forEach((c) => c.name && set.add(c.name));
    projects?.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, [categories, projects]);

  const filteredProjects = useMemo(() => {
    const list = projects || [];
    const q = searchQuery.trim().toLowerCase();
    return list.filter((p) => {
      const matchesCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.client || "").toLowerCase().includes(q) ||
        (p.summary || "").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [projects, searchQuery, selectedCategory]);

  return (
    <div className="max-w-[1440px] mx-auto">
      <DashboardPageHeader
        eyebrow="Content CMS"
        count={projects?.length || 0}
        title="Projects Showcase"
        description="Manage portfolio case studies, preview artwork, external links, and Home page visibility."
        actionLabel="Add New Project"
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
        placeholder="Search by title, client, or summary..."
        rightSlot={
          categoryFilterOptions.length > 2 &&
          categoryFilterOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#3b46ff] text-white"
                  : "bg-white border border-[#e3e8f7] text-[#5c6380] hover:text-[#111536]"
              }`}
            >
              {cat}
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
                  Project
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a]">
                  Category
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-[#646c8a] hidden md:table-cell">
                  Visibility
                </th>
                <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-right text-[#646c8a]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1fb]">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="hover:bg-[#f8faff] transition-colors"
                >
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="size-12 rounded-xl overflow-hidden shrink-0 border border-[#e3e8f7]"
                        style={{
                          background:
                            project.gradient ||
                            "linear-gradient(135deg, #3b46ff, #8d8afd)",
                        }}
                      >
                        {project.image_url && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={project.image_url}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm sm:text-base text-[#111536] truncate">
                          {project.title}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-[#646c8a]">
                          {project.client && <span>Client: {project.client}</span>}
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#3b46ff] hover:underline"
                            >
                              <span>{project.link.replace(/^https?:\/\//, "")}</span>
                              <ExternalLink className="size-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 sm:p-5">
                    <span className="inline-flex items-center bg-[#eef2ff] border border-[#dce3ff] text-[#3b46ff] px-3 py-1 rounded-full text-xs font-semibold">
                      {project.category}
                    </span>
                  </td>

                  <td className="p-4 sm:p-5 hidden md:table-cell">
                    {project.show_on_home ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium text-xs bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        Home &amp; Work
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[#5c6380] font-medium text-xs bg-[#f4f6ff] border border-[#e3e8f7] px-2.5 py-1 rounded-full">
                        <span className="size-1.5 rounded-full bg-[#9aa0bc]" />
                        Work Page Only
                      </span>
                    )}
                  </td>

                  <td className="p-4 sm:p-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(project)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#3b46ff] bg-[#eef2ff] hover:bg-[#e1e8ff] border border-[#dce3ff] transition-colors cursor-pointer"
                      >
                        <Edit2 className="size-3.5" />
                        <span>Edit</span>
                      </button>

                      <DeleteActionButton
                        itemName={project.title}
                        compact
                        onDelete={() => deleteProject(project.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center">
                    <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-[#eef2ff] text-[#3b46ff] mb-3">
                      <FolderKanban className="size-6" />
                    </div>
                    <h3 className="text-base font-semibold text-[#111536]">
                      No matching projects
                    </h3>
                    <p className="text-xs text-[#646c8a] mt-1">
                      {searchQuery || selectedCategory !== "All"
                        ? "Try clearing your search or category filter."
                        : "Get started by adding your first portfolio project."}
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
        title={editingProject ? "Edit Project" : "Add New Project"}
        subtitle="Changes sync directly with your Home showcase and Work page."
        maxWidth="max-w-2xl"
      >
        <ProjectForm
          initialData={editingProject || undefined}
          onClose={handleCloseModal}
          categories={categories}
        />
      </DashboardModal>
    </div>
  );
}
