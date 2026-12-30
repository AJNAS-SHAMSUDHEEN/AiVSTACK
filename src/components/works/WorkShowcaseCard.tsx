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

  useEffect(() => {
    if (!safeLiveUrl || !frameRef.current) return;

    const updateScale = () => {
      if (!frameRef.current) return;
      const width = frameRef.current.clientWidth;
      if (width > 0) {
        setFrameScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frameRef.current);
    return () => observer.disconnect();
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
    <article className="group h-full rounded-[22px] border border-white/15 bg-[var(--card-dark)] hover:border-[var(--cyan)]/60 shadow-[0_12px_30px_rgba(3,7,18,0.45)] overflow-hidden transition-all duration-300 flex flex-col">
      {/* Top 16:10 Live Website Preview / Image Frame */}
      <div
        ref={frameRef}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ink)] border-b border-white/10"
      >
        {/* Backdrop fallback image or domain preview (shows underneath if iframe blocks framing or while loading) */}
        {customImage ? (
          <img
            src={customImage}
            alt={`${work.title} preview`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#161D33] via-[#0B1020] to-[#1E1B4B] p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 border border-white/15 text-[var(--cyan)] mb-2.5">
              <Globe className="h-5 w-5" />
            </div>
            <span className="text-xs font-semibold text-white line-clamp-1">
              {work.title || "Live Website"}
            </span>
            {hostname && (
              <span className="mt-1 text-[11px] font-mono text-[var(--muted-on-dark)]">
                {hostname}
              </span>
            )}
          </div>
        )}

        {/* Scaled Live Desktop Website Preview when liveUrl is provided */}
        {safeLiveUrl && (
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

        {/* Subtle edge vignette + non-blocking top-right visit icon */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--ink)]/55 via-transparent to-transparent" />

        <div className="pointer-events-none absolute top-3 right-3 z-20">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)]/75 border border-white/20 text-white backdrop-blur-md group-hover:bg-[var(--cyan)] group-hover:text-[var(--ink)] group-hover:border-[var(--cyan)] transition-colors shadow-md">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Bottom Info Panel (Matching reference hierarchy) */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1.5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--cyan)]">
            {work.category || "Web Development"}
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-[var(--cyan)] transition-colors">
            {work.title || "Untitled Work"}
          </h3>
          {work.shortDescription && work.shortDescription.trim().length > 0 && (
            <p className="text-xs sm:text-sm text-[var(--muted-on-dark)] leading-relaxed line-clamp-2 pt-0.5">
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
        className="block h-full rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)]"
      >
        {cardBody}
      </a>
    );
  }

  return (
    <Link
      href={`/portfolio/${work.slug}`}
      aria-label={`View details for ${work.title}`}
      className="block h-full rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)]"
    >
      {cardBody}
    </Link>
  );
}
