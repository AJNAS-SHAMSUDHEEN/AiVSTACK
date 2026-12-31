"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-[var(--cloud)] border-t border-[var(--ink)]/10 text-[var(--ink)] text-center">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[520px] rounded-full bg-[var(--indigo)]/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--indigo)]">
            Ready to Start
          </span>

          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ink)] leading-tight">
            Start With One Conversation
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[var(--slate)] max-w-xl mx-auto leading-relaxed">
            Tell us about the website, custom business software, mobile app, or AI workflow you
            want to build, and we will help plan the simplest path to launch.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Link
              href="/start-a-project"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] text-white px-7 py-3.5 text-sm font-bold transition-colors shadow-sm"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="https://wa.me/918921202909"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white hover:border-[var(--indigo)]/50 px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-colors shadow-xs"
            >
              <MessageCircle className="h-4 w-4 text-[var(--indigo)]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
