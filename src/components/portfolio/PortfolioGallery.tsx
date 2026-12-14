"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { INITIAL_PROJECTS, Project, ProjectStatus } from "@/data/projects";
import { ArrowUpRight, CheckCircle2, Clock, Lightbulb, Filter } from "lucide-react";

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

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--ink)]/85 backdrop-blur-sm text-[var(--cyan)] text-[11px] font-semibold border border-white/15">
            <CheckCircle2 className="h-3 w-3" />
            <span>Completed</span>
          </span>
        );
      case "In Development":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--ink)]/85 backdrop-blur-sm text-white text-[11px] font-semibold border border-white/15">
            <Clock className="h-3 w-3 text-[var(--violet-light)]" />
            <span>In Development</span>
          </span>
        );
      case "Concept / Prototype":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--ink)]/85 backdrop-blur-sm text-white text-[11px] font-semibold border border-white/15">
            <Lightbulb className="h-3 w-3 text-[var(--violet-light)]" />
            <span>Prototype</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--ink)]/85 text-white text-[11px] font-semibold border border-white/15">
            {status}
          </span>
        );
    }
  };

  return (
    <div>
      {/* Category Pills & Status Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-white/10 mb-10">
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
                    : "bg-[var(--card-dark)] border border-white/10 text-[var(--muted-on-dark)] hover:border-[var(--cyan)]/40 hover:text-white"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    selectedCategory === cat
                      ? "bg-white/20 text-white"
                      : "bg-[var(--ink)] text-[var(--muted-on-dark)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted-on-dark)] shrink-0">
          <Filter className="h-3.5 w-3.5" />
          <span>Status:</span>
          <select
            aria-label="Filter projects by status"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-full border border-white/15 bg-[var(--card-dark)] px-3.5 py-1.5 text-xs font-semibold text-white focus:border-[var(--cyan)] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="In Development">In Development</option>
          </select>
        </div>
      </div>

      {/* Grid of Work */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filtered.map((project) => {
          const previewImg =
            project.thumbnailUrl ||
            project.galleryImages?.[0] ||
            "/assets/images/og-image.png";

          return (
            <div
              key={project.id}
              className="group rounded-[24px] bg-[var(--card-dark)] border border-white/10 overflow-hidden hover:border-[var(--cyan)]/40 transition-colors flex flex-col justify-between"
            >
              {/* Visual Preview Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ink)]">
                <Image
                  src={previewImg}
                  alt={`${project.title} preview screenshot`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-103"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/90 via-[var(--ink)]/30 to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  {getStatusBadge(project.projectStatus)}
                  <span className="font-mono text-[11px] font-semibold text-white bg-[var(--ink)]/75 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                    {project.completionDate || "2026"}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-semibold tracking-wider text-[var(--cyan)] uppercase">
                    {project.category}
                  </span>
                  <h2 className="font-heading text-lg font-bold text-white mt-0.5">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologyStack.slice(0, 4).map((tech: string) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-[var(--ink)] text-white text-[11px] font-semibold border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologyStack.length > 4 && (
                      <span className="px-2 py-1 rounded-full bg-[var(--ink)] text-[var(--muted-on-dark)] text-[11px] font-semibold">
                        +{project.technologyStack.length - 4}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center justify-between w-full pt-1 text-xs font-semibold text-white group-hover:text-[var(--cyan)] transition-colors"
                  >
                    <span>Explore Case Study</span>
                    <div className="h-8 w-8 rounded-full bg-[var(--ink)] group-hover:bg-[var(--indigo)] text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
