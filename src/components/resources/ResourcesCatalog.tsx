"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { ResourceItem, ResourceType } from "@/lib/resources";
import { ResourceCard } from "./ResourceCard";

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-on-dark)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or Instagram keyword (e.g. TOUR)..."
            aria-label="Search free resources"
            className="w-full rounded-full border border-[#94A3B8]/25 bg-[#1C2541] pl-11 pr-10 py-3 text-sm text-white placeholder:text-[var(--muted-on-dark)]/65 focus:border-[var(--cyan)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-on-dark)] hover:text-white"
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
                    ? "bg-[var(--indigo)] text-white border border-white/15"
                    : "bg-[#1C2541] border border-[#94A3B8]/25 text-[var(--muted-on-dark)] hover:text-white hover:border-[var(--cyan)]/50"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    active ? "bg-white/20 text-white" : "bg-[var(--ink)] text-[var(--muted-on-dark)]"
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
        <div className="rounded-[24px] border border-[#94A3B8]/25 bg-[#1C2541] p-10 text-center space-y-3">
          <p className="font-heading text-lg font-bold text-white">
            No matching resources found
          </p>
          <p className="text-sm text-[var(--muted-on-dark)]">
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
          {filtered.map((item) => (
            <ResourceCard key={item.id || item.slug} resource={item} />
          ))}
        </div>
      )}
    </div>
  );
}
