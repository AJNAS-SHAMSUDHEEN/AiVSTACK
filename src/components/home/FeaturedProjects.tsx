"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { MotionReveal } from "@/components/ui/MotionReveal";

const PROJECTS = [
  {
    name: "Personal Money Manager",
    filterKey: "mobile",
    badge: "MOBILE APP",
    subtitle: "Offline-first Flutter finance & debt ledger",
    slug: "personal-money-manager",
    image: "/portfolio/money-manager/01_dashboard_home.jpg",
    alt: "Personal Money Manager mobile app dashboard showing account balances and expense overview",
  },
  {
    name: "Community Fund Portal",
    filterKey: "software",
    badge: "BUSINESS SOFTWARE",
    subtitle: "Multi-tier civic fundraising & treasury platform",
    slug: "community-fund-portal",
    image: "/portfolio/community-fund/01_administrative_dashboard.jpg",
    alt: "Community Fund Portal administrative dashboard displaying verified collections and goal progress",
  },
  {
    name: "YouTube Media Platform",
    filterKey: "ai-web",
    badge: "PWA & ASYNC API",
    subtitle: "React 19 PWA with FastAPI & FFmpeg pipeline",
    slug: "youtube-downloader",
    image: "/portfolio/youtube-downloader/01_pwa_interface.png",
    alt: "YouTube Media Platform PWA dark interface with format and quality selection",
  },
  {
    name: "Wedding Invitation Website",
    filterKey: "web",
    badge: "WEBSITE DESIGN",
    subtitle: "Custom interactive invites, maps & guest RSVP",
    slug: "wedding-invitation-website",
    image: "/portfolio/placeholders/wedding-invitation-preview.svg",
    alt: "Digital wedding invitation website preview layout",
  },
  {
    name: "Madrasa Management System",
    filterKey: "software",
    badge: "EDUCATION ERP",
    subtitle: "Student records, attendance & fee management",
    slug: "madrasa-management-system",
    image: "/portfolio/placeholders/madrasa-management-preview.svg",
    alt: "Madrasa Management System software preview showing student and ledger management",
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "software", label: "Business Software" },
  { id: "web", label: "Websites" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ai-web", label: "Web Apps & Utilities" },
];

export function FeaturedProjects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeIdx, setActiveIdx] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [cardSpread, setCardSpread] = useState(235);

  const filtered =
    selectedFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterKey === selectedFilter);

  const count = filtered.length;
  const safeActiveIdx = count > 0 ? activeIdx % count : 0;

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) setCardSpread(160);
      else if (w < 1024) setCardSpread(205);
      else setCardSpread(245);
    };
    updateSpread();
    window.addEventListener("resize", updateSpread);
    return () => window.removeEventListener("resize", updateSpread);
  }, []);

  // Continuous smooth automatic cycling through projects
  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused, count]);

  const handleFilterChange = (filterId: string) => {
    setSelectedFilter(filterId);
    setActiveIdx(filterId === "all" ? 1 : 0);
  };

  const getCircularOffset = (index: number) => {
    if (count <= 1) return 0;
    let diff = index - safeActiveIdx;
    const half = count / 2;
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return diff;
  };

  return (
    <section className="py-16 sm:py-24 bg-[var(--surface-alt)]/80 border-b border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <MotionReveal>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cyan)]">
              Work Showcase
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Recent projects in motion
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
              Software systems, websites, and mobile apps designed and built by AiVstack.
            </p>
          </div>
        </MotionReveal>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => {
            const active = selectedFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => handleFilterChange(f.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--indigo)] text-white"
                    : "bg-[var(--card-dark)] border border-white/10 text-[var(--muted-on-dark)] hover:text-white hover:border-[var(--cyan)]/40"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Coverflow Showcase */}
        <div className="relative mt-10 sm:mt-12 h-[390px] sm:h-[440px] flex items-center justify-center [perspective:1200px]">
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIdx((safeActiveIdx - 1 + count) % count)}
                aria-label="Previous project"
                className="absolute left-0 sm:left-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[var(--ink)]/80 text-white hover:border-[var(--cyan)] hover:text-[var(--cyan)] backdrop-blur-md transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((safeActiveIdx + 1) % count)}
                aria-label="Next project"
                className="absolute right-0 sm:right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[var(--ink)]/80 text-white hover:border-[var(--cyan)] hover:text-[var(--cyan)] backdrop-blur-md transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {filtered.map((project, idx) => {
            const offset = getCircularOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            if (!isVisible) return null;

            const translateX =
              absOffset === 0
                ? 0
                : Math.sign(offset) * (absOffset === 1 ? cardSpread : cardSpread * 1.75);
            const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.85 : 0.72;
            const rotateY = offset * -11;
            const zIndex = 30 - absOffset * 10;
            const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.78 : 0.42;

            return (
              <motion.div
                key={project.slug}
                initial={false}
                animate={{
                  x: translateX,
                  scale,
                  rotateY,
                  opacity,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ zIndex }}
                onMouseEnter={() => {
                  if (isCenter) setIsPaused(true);
                }}
                onMouseLeave={() => {
                  if (isCenter) setIsPaused(false);
                }}
                onClick={() => {
                  if (!isCenter) setActiveIdx(idx);
                }}
                className={`absolute w-[250px] sm:w-[290px] md:w-[310px] h-[350px] sm:h-[400px] rounded-[24px] overflow-hidden border bg-[var(--card-dark)] shadow-2xl ${
                  isCenter
                    ? "group border-[var(--cyan)]/45 cursor-pointer"
                    : "border-white/15 cursor-pointer hover:border-[var(--violet-light)]/50"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 250px, 310px"
                  priority={isCenter}
                />

                <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)]/85 via-[var(--ink)]/25 to-[var(--ink)]/90 pointer-events-none" />

                <div className="relative z-10 p-5 space-y-2.5">
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    {project.badge}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--muted-on-dark)] line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--ink)] group-hover:bg-[var(--cyan)] transition-colors shadow-md">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {isCenter && (
                  <Link
                    href={`/portfolio/${project.slug}`}
                    aria-label={`View case study for ${project.name}`}
                    className="absolute inset-0 z-30"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Elongated Pill Pagination Dots */}
        {count > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {filtered.map((proj, idx) => {
              const active = idx === safeActiveIdx;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Show ${proj.name}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? "w-7 bg-[var(--cyan)]" : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[var(--card-dark)] hover:border-[var(--cyan)]/60 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="h-4 w-4 text-[var(--cyan)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
