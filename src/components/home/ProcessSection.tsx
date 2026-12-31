"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare, Compass, Code2, Rocket } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const STEPS = [
  {
    number: "01",
    title: "Talk",
    description:
      "Tell us what you want to build, who will use it, and what problem it needs to solve.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We map out the pages, features, technical stack, and a realistic delivery timeline together.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Build",
    description:
      "We design and code your software in steady milestones, sharing progress previews you can test.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test across phones and desktops, take your product live, and support you after handover.",
    icon: Rocket,
  },
];

export function ProcessSection() {
  return (
    <section className="py-16 sm:py-24 bg-[var(--cloud)]/60 border-b border-[var(--ink)]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--indigo)]">
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
              <span>How We Work</span>
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
              From Idea to Launch in Four Clear Steps
            </h2>

            <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
              A clear, predictable workflow so you always know what is being built and when it
              ships.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <MotionReveal key={step.number} delay={idx * 0.06}>
                <div className="rounded-[22px] border border-[var(--ink)]/10 bg-white p-6 sm:p-7 h-full flex flex-col justify-between hover:border-[var(--indigo)]/45 hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_24px_rgba(11,16,32,0.04)] hover:shadow-[0_14px_30px_rgba(67,56,202,0.08)]">
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <span className="font-heading text-3xl font-bold text-[var(--ink)]/15 leading-none select-none">
                        {step.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--indigo)]/10 border border-[var(--indigo)]/15 text-[var(--indigo)]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[var(--ink)] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--slate)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-10 text-center text-xs sm:text-sm text-[var(--slate)]">
          Want to see our full workflow and milestones?{" "}
          <Link
            href="/process"
            className="font-semibold text-[var(--indigo)] hover:underline inline-flex items-center gap-1"
          >
            <span>See Detailed Process</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
