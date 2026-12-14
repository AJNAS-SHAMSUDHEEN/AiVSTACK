"use client";

import Link from "next/link";
import { ArrowUpRight, MessageSquare, Compass, Code2, Rocket } from "lucide-react";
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
    <section className="py-16 sm:py-24 bg-[var(--ink)]/75 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mb-12 sm:mb-14 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
              How We Work
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              From idea to launch in four clear steps
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
              A straightforward process designed so you always know what is being built and when it
              ships.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <MotionReveal key={step.number} delay={idx * 0.06}>
                <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-7 h-full flex flex-col justify-between hover:border-[var(--cyan)]/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--indigo)] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-heading text-sm font-bold text-[var(--cyan)]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12">
          <Link
            href="/process"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[var(--card-dark)] hover:border-[var(--cyan)]/60 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            <span>See Detailed Process</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--cyan)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
