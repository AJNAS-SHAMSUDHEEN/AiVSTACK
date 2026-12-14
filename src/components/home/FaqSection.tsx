"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const FAQS = [
    {
      q: "What technologies does AiVstack use to build products?",
      a: "We work with Next.js, React, and TypeScript for fast web platforms; Flutter and Dart for cross-platform Android and iOS apps; Python and FastAPI for backend APIs and automation; and PostgreSQL, Firestore, or SQLite depending on your product needs.",
    },
    {
      q: "How does your Talk, Plan, Build, Launch process work?",
      a: "We start by talking through your goals, agree on a clear plan and feature scope, build in regular testable milestones, and launch after thorough checks across mobile and desktop devices.",
    },
    {
      q: "Can you build offline-first mobile apps?",
      a: "Yes. For example, our Personal Money Manager app stores data locally on the device using SQLite so users can track transactions reliably even without an active internet connection.",
    },
    {
      q: "Who owns the source code and design assets after launch?",
      a: "You receive full ownership of the custom source code, databases, and design assets produced for your project.",
    },
    {
      q: "Do you provide support after the website or app goes live?",
      a: "Yes. We help with deployment, updates, bug fixes, and new feature additions after launch so your software keeps running smoothly.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[var(--surface-alt)]/80 border-b border-white/10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
              Common Questions
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
              Clear answers on how we work, what technologies we use, and what you receive.
            </p>
          </div>
        </MotionReveal>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-[20px] border transition-colors duration-200 bg-[var(--card-dark)] overflow-hidden ${
                  isOpen
                    ? "border-[var(--cyan)]/40"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)]"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-sm sm:text-base font-bold text-white pr-4">
                    {faq.q}
                  </span>
                  <span
                    className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center transition-transform duration-200 ${
                      isOpen
                        ? "bg-[var(--indigo)] text-[var(--cyan)] rotate-180"
                        : "bg-[var(--ink)] text-[var(--muted-on-dark)]"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm text-[var(--muted-on-dark)] leading-relaxed border-t border-white/10">
                    <div className="pt-4">{faq.a}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
