"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { INITIAL_PROJECTS, Project } from "@/data/projects";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { WorkShowcaseCard } from "@/components/works/WorkShowcaseCard";

interface FeaturedProjectsProps {
  works?: Project[];
}

export function FeaturedProjects({ works = INITIAL_PROJECTS }: FeaturedProjectsProps) {
  const featuredWorks = useMemo(
    () => works.filter((w) => w.isFeatured !== false),
    [works]
  );

  const items = featuredWorks.length > 0 ? featuredWorks : works;
  const count = items.length;

  const [visibleCount, setVisibleCount] = useState(3);
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateVisibleCount = () => {
      const w = window.innerWidth;
      if (w < 768) setVisibleCount(1);
      else if (w < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxStart = Math.max(0, count - visibleCount);
  const safeStart = Math.min(startIndex, maxStart);

  useEffect(() => {
    if (isPaused || maxStart <= 0) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused, maxStart]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <section
      id="our-works"
      className="scroll-mt-20 py-16 sm:py-24 bg-white/75 backdrop-blur-[2px] border-b border-[var(--ink)]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Subtle Watermark */}
        <MotionReveal>
          <div className="relative text-center max-w-2xl mx-auto pt-4 pb-2">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 font-heading text-6xl sm:text-8xl font-extrabold tracking-tight text-[var(--ink)]/[0.04] leading-none"
            >
              Works
            </span>
            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--indigo)]">
                <span className="h-px w-6 bg-[var(--indigo)]/50" />
                <span>Selected Portfolio</span>
                <span className="h-px w-6 bg-[var(--indigo)]/50" />
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink)] tracking-tight">
                Our Works
              </h2>
              <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                Explore websites, software platforms, and digital products crafted by AiVstack — tap
                any work to open it directly.
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Auto Side-Scrolling 3-Card Showcase Track */}
        <MotionReveal delay={0.08}>
          <div
            className="relative mt-10 sm:mt-12"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
          {maxStart > 0 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous work"
                className="absolute -left-1 sm:-left-4 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ink)]/15 bg-white text-[var(--ink)] hover:border-[var(--indigo)] hover:text-[var(--indigo)] shadow-md transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next work"
                className="absolute -right-1 sm:-right-4 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ink)]/15 bg-white text-[var(--ink)] hover:border-[var(--indigo)] hover:text-[var(--indigo)] shadow-md transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="overflow-hidden px-1 sm:px-4 py-2">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `translate3d(-${(safeStart * 100) / visibleCount}%, 0, 0)`,
              }}
            >
              {items.map((work) => (
                <div
                  key={work.id || work.slug}
                  className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-2.5 sm:px-3"
                >
                  <WorkShowcaseCard work={work} />
                </div>
              ))}
            </div>
          </div>
          </div>
        </MotionReveal>

        {/* Bottom Elongated Pill Pagination Dots */}
        {maxStart > 0 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: maxStart + 1 }).map((_, idx) => {
              const active = idx === safeStart;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Show works slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-[var(--indigo)]"
                      : "w-2 bg-[var(--ink)]/20 hover:bg-[var(--ink)]/40"
                  }`}
                />
              );
            })}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] hover:border-[var(--indigo)]/50 px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ink)] transition-colors"
          >
            <span>View All Works</span>
            <ArrowRight className="h-4 w-4 text-[var(--indigo)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
