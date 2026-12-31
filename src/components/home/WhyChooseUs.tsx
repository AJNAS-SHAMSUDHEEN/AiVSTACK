"use client";

import { Target, Compass } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-white/75 backdrop-blur-[2px] border-b border-[var(--ink)]/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--indigo)]">
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
              <span>Why AiVstack</span>
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
              A calm, engineering-led studio built around clarity
            </h2>

            <p className="pt-1 text-sm sm:text-base text-[var(--slate)] leading-relaxed">
              Based in Kerala, India, AiVstack works directly with local businesses, startups,
              and organizations to build software that stays fast, clean, and reliable.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MotionReveal delay={0.06}>
            <div className="rounded-[22px] border border-[var(--ink)]/10 bg-[var(--cloud)]/90 p-6 sm:p-8 h-full hover:-translate-y-1 hover:border-[var(--indigo)]/40 transition-all duration-300">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[var(--ink)] mb-2.5">
                Our Mission
              </h3>
              <p className="text-sm text-[var(--slate)] leading-relaxed">
                To turn practical business ideas into dependable software, websites, and apps
                without bloated layers or unnecessary complexity. You talk directly with the team
                building your product and own your source code cleanly.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="rounded-[22px] border border-[var(--ink)]/10 bg-[var(--cloud)]/90 p-6 sm:p-8 h-full hover:-translate-y-1 hover:border-[var(--indigo)]/40 transition-all duration-300">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[var(--ink)] mb-2.5">
                Our Approach
              </h3>
              <p className="text-sm text-[var(--slate)] leading-relaxed">
                Mobile-first interfaces, clean database architecture, fast loading times, and honest
                timelines from the first conversation through launch and post-launch support.
              </p>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
