"use client";

import { useState } from "react";
import { INITIAL_PROJECTS, Project, ProjectStatus } from "@/data/projects";
import { WorkShowcaseCard } from "@/components/works/WorkShowcaseCard";
import { Filter } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function PortfolioGallery({
  initialProjects = INITIAL_PROJECTS,
}: {
  initialProjects?: Project[];
}) {
  const uniqueCategories = Array.from(new Set(initialProjects.map((p) => p.category)));
  const categories = ["All", ...uniqueCategories];

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>("All");

  const filtered = initialProjects.filter((p) => {
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || p.projectStatus === selectedStatus;
    return matchesCat && matchesStatus;
  });

  return (
    <div>
      {/* Category Pills & Status Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[var(--ink)]/10 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? initialProjects.length
                : initialProjects.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                  selectedCategory === cat
                    ? "bg-[var(--indigo)] text-white"
                    : "bg-[var(--cloud)] border border-[var(--ink)]/10 text-[var(--slate)] hover:border-[var(--indigo)]/40 hover:text-[var(--ink)]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    selectedCategory === cat
                      ? "bg-white/20 text-white"
                      : "bg-white text-[var(--slate)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--slate)] shrink-0">
          <Filter className="h-3.5 w-3.5" />
          <span>Status:</span>
          <select
            aria-label="Filter projects by status"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] focus:border-[var(--indigo)] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="In Development">In Development</option>
          </select>
        </div>
      </div>

      {/* Grid of Works */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filtered.map((project, idx) => (
          <MotionReveal key={project.id || project.slug} delay={Math.min(idx * 0.05, 0.25)}>
            <WorkShowcaseCard work={project} />
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
