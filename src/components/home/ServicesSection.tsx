"use client";

import Link from "next/link";
import {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { MotionReveal } from "@/components/ui/MotionReveal";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
};

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24 bg-[var(--cloud)]/60 border-b border-[var(--ink)]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <MotionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--indigo)]">
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
              <span>What We Do</span>
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink)] tracking-tight">
              Software & Digital Services
            </h2>

            <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
              Practical websites, custom software, mobile apps, and AI automations built around
              your business workflow.
            </p>
          </div>
        </MotionReveal>

        {/* Clean 3x2 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Globe;
            return (
              <MotionReveal key={service.id} delay={idx * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group h-full rounded-[22px] border border-[var(--ink)]/10 bg-white p-6 sm:p-7 hover:border-[var(--indigo)]/45 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_24px_rgba(11,16,32,0.04)] hover:shadow-[0_14px_34px_rgba(67,56,202,0.09)]"
                >
                  <div>
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] mb-2 group-hover:text-[var(--indigo)] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[var(--slate)] leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--ink)]/8 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--ink)] group-hover:text-[var(--indigo)] transition-colors">
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white hover:border-[var(--indigo)]/50 px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ink)] transition-colors shadow-xs"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4 text-[var(--indigo)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
