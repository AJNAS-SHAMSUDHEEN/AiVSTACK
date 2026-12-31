"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { Project } from "@/data/projects";
import { getSafeUrl } from "@/lib/resources";

interface WorkShowcaseCardProps {
  work: Project;
  previewOnly?: boolean;
}

export function WorkShowcaseCard({ work, previewOnly = false }: WorkShowcaseCardProps) {
  const safeLiveUrl = getSafeUrl(work.liveUrl || work.deploymentDetails?.productionUrl);
  const customImage =
    work.thumbnailUrl && work.thumbnailUrl !== "/assets/images/og-image.png"
      ? work.thumbnailUrl
      : work.galleryImages?.[0] && work.galleryImages[0] !== "/assets/images/og-image.png"
        ? work.galleryImages[0]
        : "";

  const frameRef = useRef<HTMLDivElement>(null);
  const [frameScale, setFrameScale] = useState(0.28);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!safeLiveUrl || !el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    io.observe(el);

    const updateScale = () => {
      if (!frameRef.current) return;
      const width = frameRef.current.clientWidth;
      if (width > 0) {
        setFrameScale(width / 1280);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, [safeLiveUrl]);

  let hostname = "";
  if (safeLiveUrl) {
    try {
      hostname = new URL(safeLiveUrl).hostname.replace(/^www\./, "");
    } catch {
      hostname = "";
    }
  }

  const cardBody = (
    <article className="group h-full rounded-[22px] border border-[var(--ink)]/12 bg-white hover:border-[var(--indigo)]/55 shadow-[0_8px_24px_rgba(11,16,32,0.05)] hover:shadow-[0_14px_34px_rgba(67,56,202,0.1)] overflow-hidden transition-all duration-300 flex flex-col">
      {/* Top 16:10 Live Website Preview / Image Frame */}
      <div
        ref={frameRef}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--cloud)] border-b border-[var(--ink)]/10"
      >
        {/* Backdrop fallback image or light domain preview */}
        {customImage ? (
          <img
            src={customImage}
            alt={`${work.title} preview`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2FF] via-[var(--cloud)] to-[#E0E7FF] p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--indigo)]/10 border border-[var(--indigo)]/20 text-[var(--indigo)] mb-2.5">
              <Globe className="h-5 w-5" />
            </div>
            <span className="text-xs font-semibold text-[var(--ink)] line-clamp-1">
              {work.title || "Live Website"}
            </span>
            {hostname && (
              <span className="mt-1 text-[11px] font-mono text-[var(--slate)]">
                {hostname}
              </span>
            )}
          </div>
        )}

        {/* Scaled Live Desktop Website Preview only mounted near viewport for fast load */}
        {safeLiveUrl && isVisible && (
          <iframe
            src={safeLiveUrl}
            title={`${work.title} live website preview`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            sandbox="allow-scripts allow-same-origin"
            style={{
              width: "1280px",
              height: "800px",
              transform: `scale(${frameScale})`,
              transformOrigin: "top left",
            }}
            className="pointer-events-none absolute top-0 left-0 border-0 bg-white"
          />
        )}

        {/* Non-blocking top-right visit icon */}
        <div className="pointer-events-none absolute top-3 right-3 z-20">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-[var(--ink)]/15 text-[var(--ink)] backdrop-blur-md group-hover:bg-[var(--indigo)] group-hover:text-white group-hover:border-[var(--indigo)] transition-colors shadow-sm">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Bottom Info Panel */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1.5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--indigo)]">
            {work.category || "Web Development"}
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug group-hover:text-[var(--indigo)] transition-colors">
            {work.title || "Untitled Work"}
          </h3>
          {work.shortDescription && work.shortDescription.trim().length > 0 && (
            <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-2 pt-0.5">
              {work.shortDescription}
            </p>
          )}
        </div>
      </div>
    </article>
  );

  if (previewOnly) {
    return <div className="h-full">{cardBody}</div>;
  }

  if (safeLiveUrl) {
    return (
      <a
        href={safeLiveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open live website for ${work.title}`}
        className="block h-full rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--indigo)]"
      >
        {cardBody}
      </a>
    );
  }

  return (
    <Link
      href={`/portfolio/${work.slug}`}
      aria-label={`View details for ${work.title}`}
      className="block h-full rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--indigo)]"
    >
      {cardBody}
    </Link>
  );
}
