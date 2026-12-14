"use client";

import Link from "next/link";
import {
  Code2,
  Globe,
  Smartphone,
  Video,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function ServicesSection() {
  const PILLARS = [
    {
      slug: "software-app-development",
      title: "Custom Business Software",
      description:
        "Tailored internal tools, billing dashboards, ERP modules, and admin portals built around how your team actually works.",
      icon: Code2,
    },
    {
      slug: "web-development",
      title: "Website Design",
      description:
        "Fast, mobile-first business websites, landing pages, and web platforms designed for clarity, search visibility, and real enquiries.",
      icon: Globe,
    },
    {
      slug: "software-app-development",
      title: "Mobile App Development",
      description:
        "Cross-platform Android and iOS apps built with Flutter and clean local-first storage for smooth day-to-day performance.",
      icon: Smartphone,
    },
    {
      slug: "video-creative-production",
      title: "AI Video Ads",
      description:
        "Short-form promotional videos, product reels, and AI-assisted ad creatives tailored for social media campaigns.",
      icon: Video,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[var(--surface-alt)]/80 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative Introduction */}
          <div className="lg:col-span-5 space-y-5">
            <MotionReveal>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
                Services
              </span>

              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Practical software and digital products for growing teams
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
                At AiVstack, we build software without unnecessary complexity. Every website, app,
                and internal system is tailored to solve a clear business need and run reliably on
                phones and desktops alike.
              </p>

              <div className="pt-5">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: 2x2 Clean Services Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {PILLARS.map((service, idx) => {
              const Icon = service.icon;
              return (
                <MotionReveal key={service.title} delay={idx * 0.06}>
                  <div className="group rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-7 hover:border-[var(--cyan)]/40 transition-colors duration-200 h-full flex flex-col justify-between">
                    <div>
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 text-[var(--cyan)] border border-white/10">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-[var(--cyan)] transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cyan)] hover:underline"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
