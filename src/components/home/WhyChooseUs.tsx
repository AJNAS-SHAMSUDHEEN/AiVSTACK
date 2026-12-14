"use client";

import { Target, Compass } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-[var(--ink)]/75 border-b border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
              About AiVstack
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              A calm, engineering-led studio built around clarity
            </h2>

            <div className="space-y-4 pt-2 text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
              <p>
                Based in Kerala, India, AiVstack partners with local businesses, startups, and
                community organizations to build software that is easy to use and built to last.
              </p>
              <p>
                We keep communication direct and simple. You talk with the people building your
                product, see steady progress each week, and own your code and design assets cleanly.
              </p>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MotionReveal delay={0.06}>
            <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 h-full">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 text-[var(--cyan)] border border-white/10">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2.5">
                Our Mission
              </h3>
              <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                To turn practical business ideas into dependable software, websites, and apps
                without bloated layers or unnecessary jargon.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-8 h-full">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 text-[var(--cyan)] border border-white/10">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2.5">
                Our Approach
              </h3>
              <p className="text-sm text-[var(--muted-on-dark)] leading-relaxed">
                Mobile-first interfaces, clean database architecture, fast loading times, and honest
                timelines from the first conversation through launch.
              </p>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
