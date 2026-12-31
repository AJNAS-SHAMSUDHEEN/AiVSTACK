"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
    <section className="py-16 sm:py-24 bg-[var(--cloud)]/60 border-b border-[var(--ink)]/10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--indigo)]">
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
              <span>Frequently Asked Questions</span>
              <span className="h-px w-6 bg-[var(--indigo)]/50" />
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
              Common Questions
            </h2>
            <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
              Clear answers on how we work, what technologies we use, and what you receive.
            </p>
          </div>
        </MotionReveal>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <MotionReveal key={idx} delay={idx * 0.05}>
                <div
                  className={`rounded-[20px] border transition-colors duration-200 bg-white overflow-hidden shadow-xs ${
                    isOpen
                      ? "border-[var(--indigo)]/40"
                      : "border-[var(--ink)]/10 hover:border-[var(--ink)]/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--indigo)]"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-sm sm:text-base font-bold text-[var(--ink)] pr-4">
                      {faq.q}
                    </span>
                    <span
                      className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center transition-transform duration-300 ${
                        isOpen
                          ? "bg-[var(--indigo)] text-white rotate-180"
                          : "bg-[var(--cloud)] text-[var(--slate)]"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-[var(--ink)]/8"
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 text-sm text-[var(--slate)] leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
