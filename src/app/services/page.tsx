"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { SERVICES } from "@/data/services";
import {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
  LifeBuoy,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Clock,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
  LifeBuoy,
};

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "software", label: "Software & Apps", slugs: ["software-app-development", "web-development"] },
  { id: "ai", label: "AI & Video", slugs: ["ai-automation", "video-creative-production"] },
  { id: "brand", label: "Design & Marketing", slugs: ["graphic-design-branding", "digital-marketing"] },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>("web-development");

  const filteredServices = SERVICES.filter((s) => {
    if (activeCategory === "all") return true;
    const cat = CATEGORIES.find((c) => c.id === activeCategory);
    return cat?.slugs?.includes(s.slug);
  });

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-[var(--cloud)] text-[var(--ink)] pt-14 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[var(--ink)]/10">
          <div
            className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full bg-[var(--indigo)]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-[var(--violet)]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center rounded-full border border-[var(--indigo)]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[var(--indigo)] shadow-xs">
                AiVstack Services • Kerala, India
              </span>

              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                What we{" "}
                <span className="text-[var(--indigo)]">build.</span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--slate)] max-w-2xl leading-relaxed">
                Custom Business Software, Website Design, Mobile App Development, AI Video Ads, and
                Wedding Invitation Websites—built cleanly with direct communication.
              </p>

              {/* Category Filter Pills */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      activeCategory === cat.id
                        ? "bg-[var(--indigo)] text-white"
                        : "bg-white border border-[var(--ink)]/12 text-[var(--slate)] hover:text-[var(--ink)] hover:border-[var(--indigo)]/40"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Services Showcase List */}
        <section className="py-16 sm:py-20 bg-white border-b border-[var(--ink)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-5">
              {filteredServices.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.iconName] || Code2;
                const isExpanded = expandedSlug === service.slug;

                return (
                  <div
                    key={service.slug}
                    className={`rounded-[24px] border bg-white transition-colors duration-200 overflow-hidden shadow-xs ${
                      isExpanded
                        ? "border-[var(--indigo)]/45"
                        : "border-[var(--ink)]/10 hover:border-[var(--ink)]/25"
                    }`}
                  >
                    {/* Header Row */}
                    <button
                      type="button"
                      onClick={() => setExpandedSlug(isExpanded ? null : service.slug)}
                      className="w-full text-left p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-pointer group"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                        <div
                          className={`h-12 w-12 sm:h-14 sm:w-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors border ${
                            isExpanded
                              ? "bg-[var(--indigo)] text-white border-[var(--indigo)]"
                              : "bg-[var(--cloud)] text-[var(--indigo)] border-[var(--ink)]/10"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[var(--slate)]">
                              0{idx + 1}
                            </span>
                            <span className="text-xs font-semibold text-[var(--indigo)]">
                              {service.tagline}
                            </span>
                          </div>
                          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[var(--ink)] mt-1 group-hover:text-[var(--indigo)] transition-colors">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-5 md:max-w-md w-full">
                        <p className="text-sm text-[var(--slate)] line-clamp-2 hidden sm:block">
                          {service.shortDescription}
                        </p>
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center border transition-transform duration-200 shrink-0 ${
                            isExpanded
                              ? "bg-[var(--indigo)] text-white border-[var(--indigo)] rotate-180"
                              : "border-[var(--ink)]/15 text-[var(--slate)]"
                          }`}
                        >
                          <ChevronDown className="h-5 w-5" />
                        </div>
                      </div>
                    </button>

                    {/* Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-[var(--ink)]/10 bg-[var(--cloud)] p-6 sm:p-8"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            <div className="lg:col-span-7 space-y-6">
                              <div>
                                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--indigo)] mb-2">
                                  Overview
                                </h3>
                                <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                                  {service.fullDescription}
                                </p>
                              </div>

                              <div>
                                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--slate)] mb-3">
                                  What Is Included
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  {service.deliverables.map((item, fIdx) => (
                                    <div
                                      key={fIdx}
                                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink)] font-medium"
                                    >
                                      <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0 mt-0.5" />
                                      <span>{item}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="lg:col-span-5 flex flex-col justify-between space-y-5 bg-white p-6 rounded-[20px] border border-[var(--ink)]/10">
                              <div>
                                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--slate)] mb-3">
                                  Technologies
                                </h4>
                                <div className="flex flex-wrap gap-1.5">
                                  {service.capabilities.map((tech) => (
                                    <span
                                      key={tech}
                                      className="px-2.5 py-1 rounded-full bg-[var(--cloud)] border border-[var(--ink)]/10 text-[var(--ink)] text-xs font-semibold"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-2.5 pt-4 border-t border-[var(--ink)]/10 text-xs text-[var(--slate)]">
                                <div className="flex items-center justify-between">
                                  <span className="flex items-center gap-1.5">
                                    <Clock className="h-3.5 w-3.5 text-[var(--indigo)]" />
                                    <span>Typical Timeline:</span>
                                  </span>
                                  <span className="font-semibold text-[var(--ink)]">2 – 6 Weeks</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="flex items-center gap-1.5">
                                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--indigo)]" />
                                    <span>Ownership:</span>
                                  </span>
                                  <span className="font-semibold text-[var(--ink)]">100% Client-Owned</span>
                                </div>
                              </div>

                              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                                <Link
                                  href={`/start-a-project?service=${service.slug}`}
                                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] py-3 px-5 text-xs font-semibold text-white transition-colors"
                                >
                                  <span>Request Quote</span>
                                  <ArrowUpRight className="h-4 w-4" />
                                </Link>
                                <Link
                                  href={`/services/${service.slug}`}
                                  className="inline-flex items-center justify-center px-4 py-3 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--indigo)]/60 transition-colors"
                                >
                                  <span>Details</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Simple Comparison */}
        <section className="py-16 sm:py-20 bg-[var(--cloud)]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--indigo)]">
                Why AiVstack
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--ink)] mt-2">
                Direct collaboration without layers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[24px] p-7 sm:p-9 bg-white border border-[var(--ink)]/10 space-y-5">
                <div className="inline-block px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  Typical Bloated Agencies
                </div>
                <ul className="space-y-3.5 text-sm text-[var(--slate)]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Middle layers slowing down simple answers and updates.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Long timelines before you ever see working screens.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Closed templates that are hard to adapt later.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[24px] p-7 sm:p-9 bg-white border border-[var(--indigo)]/35 space-y-5 shadow-xs">
                <div className="inline-block px-3 py-1 rounded-full bg-[var(--indigo)] text-white text-xs font-semibold">
                  AiVstack Studio
                </div>
                <ul className="space-y-3.5 text-sm text-[var(--slate)]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0 mt-0.5" />
                    <span>Talk directly with the builders on WhatsApp and email.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0 mt-0.5" />
                    <span>Clear Talk, Plan, Build, Launch milestones you can test early.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0 mt-0.5" />
                    <span>Clean, custom code and full ownership transferred to you.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
