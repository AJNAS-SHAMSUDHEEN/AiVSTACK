"use client";

import Link from "next/link";
import {
  Terminal,
  FileText,
  FileDown,
  ExternalLink,
  ArrowUpRight,
  Tag,
  Pin,
} from "lucide-react";
import {
  ResourceItem,
  ResourceType,
  getResourceCtaLabel,
  getResourceTypeLabel,
  getSafeUrl,
} from "@/lib/resources";

function getTypeIcon(type: ResourceType) {
  switch (type) {
    case "prompt":
      return Terminal;
    case "pdf":
      return FileText;
    case "file":
      return FileDown;
    case "link":
      return ExternalLink;
    default:
      return Terminal;
  }
}

interface ResourceCardProps {
  resource: ResourceItem;
  previewOnly?: boolean;
}

export function ResourceCard({ resource, previewOnly = false }: ResourceCardProps) {
  const Icon = getTypeIcon(resource.type);
  const typeLabel = getResourceTypeLabel(resource.type);
  const ctaLabel = getResourceCtaLabel(resource.type);
  const safeCover = getSafeUrl(resource.coverImageUrl);

  const cardInner = (
    <article className="group h-full rounded-[24px] border border-[var(--ink)]/12 bg-white shadow-[0_8px_24px_rgba(11,16,32,0.05)] overflow-hidden hover:border-[var(--indigo)]/55 hover:shadow-[0_14px_32px_rgba(67,56,202,0.1)] transition-all duration-200 flex flex-col justify-between">
      {/* Top Visual: Cover Image or Icon Header */}
      {safeCover ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--cloud)] border-b border-[var(--ink)]/10">
          <img
            src={safeCover}
            alt={`${resource.title} cover preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
          />
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[var(--ink)]/15 px-3 py-1 text-[11px] font-semibold text-[var(--indigo)] shadow-xs">
                <Icon className="h-3 w-3" />
                <span>{typeLabel}</span>
              </span>
              {resource.pinned && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--indigo)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                  <Pin className="h-2.5 w-2.5" />
                  <span>Pinned</span>
                </span>
              )}
            </div>
            {resource.keyword && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                <Tag className="h-2.5 w-2.5" />
                <span>{resource.keyword}</span>
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="px-6 pt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--indigo)]/10 border border-[var(--indigo)]/15 text-[var(--indigo)]">
              <Icon className="h-5 w-5" />
            </span>
            <span className="inline-flex items-center rounded-full bg-[var(--cloud)] border border-[var(--ink)]/10 px-3 py-1 text-[11px] font-semibold text-[var(--indigo)]">
              {typeLabel}
            </span>
            {resource.pinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--indigo)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <Pin className="h-2.5 w-2.5" />
                <span>Pinned</span>
              </span>
            )}
          </div>

          {resource.keyword && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shrink-0">
              <Tag className="h-2.5 w-2.5" />
              <span>{resource.keyword}</span>
            </span>
          )}
        </div>
      )}

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2">
          {resource.tag && (
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--violet)]">
              {resource.tag}
            </span>
          )}
          <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug group-hover:text-[var(--indigo)] transition-colors">
            {resource.title || "Untitled Resource"}
          </h3>
          {resource.titleMl && (
            <p className="text-xs font-medium text-[var(--indigo)] leading-relaxed">
              {resource.titleMl}
            </p>
          )}
          <p className="text-sm text-[var(--slate)] leading-relaxed line-clamp-2 pt-0.5">
            {resource.summary || "Resource summary will appear here."}
          </p>
        </div>

        <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--indigo)] group-hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors">
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>

          {resource.steps.length > 0 && (
            <span className="text-[11px] font-semibold text-[var(--slate)]">
              {resource.steps.length} {resource.steps.length === 1 ? "step" : "steps"}
            </span>
          )}
        </div>
      </div>
    </article>
  );

  if (previewOnly) {
    return <div className="h-full">{cardInner}</div>;
  }

  return (
    <Link
      href={`/resources/${resource.slug}`}
      className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--indigo)] rounded-[24px]"
    >
      {cardInner}
    </Link>
  );
}
