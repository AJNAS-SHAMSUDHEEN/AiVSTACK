"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

const TOP_HIGHLIGHTS = [
  "Custom Websites & Business Software",
  "Android, iOS & AI Automations",
];
const BOTTOM_HIGHLIGHT = "Based in Iritty, Kannur, Kerala • Direct Engineering Team";

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent text-[var(--ink)] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[var(--ink)]/10">
      {/* Soft brand-kit cyan & indigo ambient circles in opposite corners */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 sm:h-[420px] sm:w-[420px] rounded-full bg-[#22D3EE]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-24 h-72 w-72 sm:h-[420px] sm:w-[420px] rounded-full bg-[var(--violet)]/14 blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle large logo mark watermark */}
      <div
        className="pointer-events-none absolute right-[-4%] bottom-[-10%] opacity-[0.10] select-none"
        aria-hidden="true"
      >
        <Image
          src="/assets/logos/mark.svg"
          alt=""
          width={512}
          height={512}
          className="h-64 w-64 sm:h-96 sm:w-96 object-contain"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE }}
        >
          <h1 className="font-heading tracking-tight leading-[1.08] max-w-4xl mx-auto">
            <span className="block text-3xl sm:text-5xl md:text-[54px] lg:text-[60px] font-bold text-[var(--ink)]">
              Your Idea, Built Into
            </span>
            <span className="mt-1.5 sm:mt-2.5 block text-4xl sm:text-6xl md:text-[66px] lg:text-[74px] font-extrabold tracking-tight bg-gradient-to-r from-[var(--indigo)] via-[#4F46E5] to-[var(--violet)] bg-clip-text text-transparent pb-1">
              Reliable Software.
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: HERO_EASE }}
          className="mt-6 text-base sm:text-lg text-[var(--slate)] max-w-2xl mx-auto leading-relaxed"
        >
          AiVstack builds Custom Business Software, Website Design, Mobile Apps, and AI
          Automations tailored for growing businesses in Kerala and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: HERO_EASE }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5"
        >
          <Link
            href="/start-a-project"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] text-white px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href="https://wa.me/918921202909"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white/90 hover:border-[var(--indigo)]/50 px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
          >
            <MessageCircle className="h-4 w-4 text-[var(--indigo)]" />
            <span>Chat on WhatsApp</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: HERO_EASE }}
          className="mt-12 sm:mt-16 flex flex-col items-center gap-3.5 text-xs sm:text-sm text-[var(--slate)] font-medium"
        >
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {TOP_HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="inline-flex items-center justify-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0" />
            <span>{BOTTOM_HIGHLIGHT}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
