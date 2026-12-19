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
    <article className="group h-full rounded-[24px] border border-[#94A3B8]/25 ring-1 ring-inset ring-white/5 bg-gradient-to-b from-[#202B4A] to-[#18213D] shadow-[0_12px_30px_rgba(3,7,18,0.45)] overflow-hidden hover:border-[var(--cyan)]/60 hover:from-[#243052] hover:to-[#1B2544] transition-all duration-200 flex flex-col justify-between">
      {/* Top Visual: Cover Image or Icon Header */}
      {safeCover ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--ink)] border-b border-[#94A3B8]/20">
          <img
            src={safeCover}
            alt={`${resource.title} cover preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)]/90 border border-white/15 px-3 py-1 text-[11px] font-semibold text-[var(--cyan)]">
                <Icon className="h-3 w-3" />
                <span>{typeLabel}</span>
              </span>
              {resource.pinned && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--indigo)]/95 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  <Pin className="h-2.5 w-2.5" />
                  <span>Pinned</span>
                </span>
              )}
            </div>
            {resource.keyword && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                <Tag className="h-2.5 w-2.5" />
                <span>{resource.keyword}</span>
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="px-6 pt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 border border-white/10 text-[var(--cyan)]">
              <Icon className="h-5 w-5" />
            </span>
            <span className="inline-flex items-center rounded-full bg-[var(--ink)] border border-white/10 px-3 py-1 text-[11px] font-semibold text-[var(--cyan)]">
              {typeLabel}
            </span>
            {resource.pinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--indigo)]/85 border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <Pin className="h-2.5 w-2.5" />
                <span>Pinned</span>
              </span>
            )}
          </div>

          {resource.keyword && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--ink)] shrink-0">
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
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--violet-light)]">
              {resource.tag}
            </span>
          )}
          <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-[var(--cyan)] transition-colors">
            {resource.title || "Untitled Resource"}
          </h3>
          {resource.titleMl && (
            <p className="text-xs font-medium text-[var(--cyan)]/90 leading-relaxed">
              {resource.titleMl}
            </p>
          )}
          <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed line-clamp-2 pt-0.5">
            {resource.summary || "Resource summary will appear here."}
          </p>
        </div>

        <div className="pt-4 border-t border-[#94A3B8]/20 flex items-center justify-between gap-3">
          <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--indigo)] group-hover:bg-[var(--violet)] px-5 py-2.5 text-xs font-semibold text-white transition-colors">
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>

          {resource.steps.length > 0 && (
            <span className="text-[11px] font-semibold text-[var(--muted-on-dark)]">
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
      className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)] rounded-[24px]"
    >
      {cardInner}
    </Link>
  );
}
