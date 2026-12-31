"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { ResourceItem, ResourceType } from "@/lib/resources";
import { ResourceCard } from "./ResourceCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

const TYPE_FILTERS: { id: "all" | ResourceType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "prompt", label: "Prompt" },
  { id: "pdf", label: "PDF" },
  { id: "file", label: "File" },
  { id: "link", label: "Link" },
];

export function ResourcesCatalog({ initialResources }: { initialResources: ResourceItem[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | ResourceType>("all");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialResources.filter((item) => {
      const matchesType = selectedType === "all" || item.type === selectedType;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.titleMl.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.summaryMl.toLowerCase().includes(q) ||
        item.keyword.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      );
    });
  }, [initialResources, searchQuery, selectedType]);

  return (
    <div className="space-y-8">
      {/* Search Box + Type Filter Chips */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--ink)]/10">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--slate)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or Instagram keyword (e.g. TOUR)..."
            aria-label="Search free resources"
            className="w-full rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] pl-11 pr-10 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/65 focus:border-[var(--indigo)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--slate)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {TYPE_FILTERS.map((filter) => {
            const count =
              filter.id === "all"
                ? initialResources.length
                : initialResources.filter((r) => r.type === filter.id).length;

            if (filter.id !== "all" && count === 0) return null;

            const active = selectedType === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedType(filter.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--indigo)] text-white border border-[var(--indigo)]"
                    : "bg-[var(--cloud)] border border-[var(--ink)]/12 text-[var(--slate)] hover:text-[var(--ink)] hover:border-[var(--indigo)]/40"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    active ? "bg-white/20 text-white" : "bg-white text-[var(--slate)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Grid (1 col phone, 2 tablet, 3 desktop) */}
      {filtered.length === 0 ? (
        <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-10 text-center space-y-3">
          <p className="font-heading text-lg font-bold text-[var(--ink)]">
            No matching resources found
          </p>
          <p className="text-sm text-[var(--slate)]">
            Try clearing your search or choosing another filter above.
          </p>
          {(searchQuery || selectedType !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("all");
              }}
              className="mt-2 inline-flex rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              Show All Resources
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <MotionReveal key={item.id || item.slug} delay={Math.min(idx * 0.05, 0.25)}>
              <ResourceCard resource={item} />
            </MotionReveal>
          ))}
        </div>
      )}
    </div>
  );
}
