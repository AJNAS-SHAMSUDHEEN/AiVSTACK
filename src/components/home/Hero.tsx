"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { DottedBrandMark } from "@/components/home/DottedBrandMark";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)]/75 text-white py-10 sm:py-14 lg:py-16 border-b border-white/10">
      {/* Soft indigo circles in two opposite corners */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-[var(--indigo)]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 -right-32 h-80 w-80 sm:h-[460px] sm:w-[460px] rounded-full bg-[var(--violet)]/25 blur-3xl"
        aria-hidden="true"
      />

      {/* Very faint large logo mark watermark */}
      <div
        className="pointer-events-none absolute left-[-8%] bottom-[-10%] opacity-[0.035] select-none"
        aria-hidden="true"
      >
        <Image
          src="/assets/logos/mark.svg"
          alt=""
          width={512}
          height={512}
          className="h-72 w-72 sm:h-[400px] sm:w-[400px] object-contain"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center">
          {/* Left Column: Larger Headline & Pill CTAs reducing horizontal gap */}
          <div className="lg:col-span-7 space-y-6">
            <MotionReveal delay={0.05}>
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-[66px] xl:text-[74px] font-bold tracking-tight leading-[1.06] text-white">
                Your idea, built into{" "}
                <span className="text-[var(--cyan)]">software.</span>
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <p className="text-base sm:text-xl text-[var(--muted-on-dark)] max-w-2xl leading-relaxed">
                AiVstack builds Custom Business Software, Website Design, Mobile App Development,
                and AI Video Ads for growing businesses in Kerala and beyond.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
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
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[var(--card-dark)] hover:border-[var(--cyan)]/60 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--cyan)]" />
                  <span>Chat on WhatsApp</span>
                </a>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full px-5 py-3.5 text-sm font-semibold text-[var(--muted-on-dark)] hover:text-white transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Large Open Interactive Dotted Brand Mark */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
            <DottedBrandMark />
          </div>
        </div>
      </div>
    </section>
  );
}
