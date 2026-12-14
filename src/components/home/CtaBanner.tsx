"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-24 bg-[var(--surface-alt)] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-[24px] bg-[var(--card-dark)] border border-white/10 p-8 sm:p-12 lg:p-16 text-white">
            {/* Soft indigo corner accents */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--indigo)]/35 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[var(--violet)]/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 opacity-[0.045] select-none"
              aria-hidden="true"
            >
              <Image
                src="/assets/logos/mark.svg"
                alt=""
                width={512}
                height={512}
                className="h-56 w-56 object-contain"
              />
            </div>

            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
                Let&apos;s Work Together
              </span>

              <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Your idea, built into software.
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[var(--muted-on-dark)] max-w-2xl leading-relaxed">
                Whether you need custom business software, a website, a mobile app, or an AI video
                ad, tell us what you have in mind and we will help plan the next step.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <a
                  href="https://wa.me/918921202909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[var(--ink)] hover:border-[var(--cyan)]/60 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
