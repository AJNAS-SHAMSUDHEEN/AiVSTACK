"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import {
  MessageSquare,
  Compass,
  Code2,
  Rocket,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const PHASES = [
  {
    step: "01",
    title: "Talk",
    subtitle: "Understand your idea & goals",
    icon: MessageSquare,
    summary:
      "We start with a clear conversation—either on WhatsApp, a call, or via your project brief. We listen to what your business needs and identify the simplest way to solve it.",
    deliverables: [
      "Clear summary of goals and users",
      "Feature priorities (must-have vs later)",
      "Answers to technical questions",
      "Honest timeline estimate",
    ],
    clientCheckpoint: "Shared understanding of what we are building and why",
  },
  {
    step: "02",
    title: "Plan",
    subtitle: "Scope, layout & architecture",
    icon: Compass,
    summary:
      "Before writing full code, we map out the pages, user flows, database structure, and tech stack so there are no surprises halfway through.",
    deliverables: [
      "Page and screen flow outline",
      "Database & API structure",
      "Clear milestone schedule",
      "UI direction aligned with your brand",
    ],
    clientCheckpoint: "Plan review and sign-off before development starts",
  },
  {
    step: "03",
    title: "Build",
    subtitle: "Design & engineer in milestones",
    icon: Code2,
    summary:
      "We build your website, app, or custom software in clean, modular milestones. You receive working preview links so you can test features on your phone and desktop as we go.",
    deliverables: [
      "Mobile-first responsive frontend",
      "Clean, typed backend & database integration",
      "Live staging preview links",
      "Regular progress updates",
    ],
    clientCheckpoint: "Hands-on testing of working previews before final polish",
  },
  {
    step: "04",
    title: "Launch",
    subtitle: "Test, go live & support",
    icon: Rocket,
    summary:
      "We verify forms, links, speed, and mobile responsiveness, deploy your product cleanly, and hand over access along with ongoing post-launch support.",
    deliverables: [
      "Mobile and desktop verification",
      "SEO tags, favicon & link preview setup",
      "Production deployment & domain setup",
      "Post-launch support and handover",
    ],
    clientCheckpoint: "Live launch verification and full asset handover",
  },
];

export default function ProcessPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activePhase = PHASES[activeStepIndex];

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="relative bg-[var(--cloud)] text-[var(--ink)] pt-14 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[var(--ink)]/10">
          <div
            className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full bg-[var(--indigo)]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-[var(--violet)]/12 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center rounded-full border border-[var(--indigo)]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[var(--indigo)] shadow-xs">
                How AiVstack Works
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                Talk. Plan. Build.{" "}
                <span className="text-[var(--indigo)]">Launch.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
                A clear, calm four-step process so you always know what is happening and what comes
                next.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Stage Explorer */}
        <section className="py-16 sm:py-20 bg-white border-b border-[var(--ink)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
              {PHASES.map((phase, idx) => {
                const isActive = activeStepIndex === idx;
                const Icon = phase.icon;
                return (
                  <button
                    key={phase.step}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`rounded-[20px] p-4 sm:p-6 text-left transition-colors border flex flex-col justify-between ${
                      isActive
                        ? "bg-[var(--indigo)] border-[var(--indigo)] text-white shadow-sm"
                        : "bg-[var(--cloud)] border-[var(--ink)]/10 text-[var(--ink)] hover:border-[var(--indigo)]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? "text-white" : "text-[var(--indigo)]"
                        }`}
                      >
                        {phase.step}
                      </span>
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? "text-white" : "text-[var(--slate)]"
                        }`}
                      />
                    </div>
                    <div>
                      <div className="font-heading text-base sm:text-lg font-bold">
                        {phase.title}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          isActive ? "text-white/85" : "text-[var(--slate)]"
                        }`}
                      >
                        {phase.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[var(--indigo)] bg-[var(--indigo)]/10 px-3 py-1 rounded-full border border-[var(--indigo)]/20">
                      Step {activePhase.step}
                    </span>
                    <span className="text-xs font-semibold text-[var(--slate)]">
                      {activePhase.subtitle}
                    </span>
                  </div>

                  <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--ink)]">
                    {activePhase.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                    {activePhase.summary}
                  </p>

                  <div className="p-4 rounded-2xl bg-white border border-[var(--ink)]/10 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-[var(--indigo)] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)] block">
                        Checkpoint
                      </span>
                      <span className="text-xs sm:text-sm text-[var(--ink)] font-semibold mt-0.5 block">
                        {activePhase.clientCheckpoint}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-[20px] p-6 sm:p-7 border border-[var(--ink)]/10 space-y-4">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
                    What Happens In This Step
                  </h3>
                  <ul className="space-y-3">
                    {activePhase.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5 text-sm font-semibold text-[var(--ink)]">
                        <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guarantees */}
        <section className="py-16 sm:py-20 bg-[var(--cloud)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--indigo)]">
                Our Standards
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--ink)] mt-2">
                What you can expect from AiVstack
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 rounded-[24px] bg-white border border-[var(--ink)]/10 space-y-3 shadow-xs">
                <div className="h-11 w-11 rounded-2xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                  Full Ownership
                </h3>
                <p className="text-sm text-[var(--slate)] leading-relaxed">
                  You own your codebase, domain, database, and design assets cleanly with zero
                  vendor lock-in.
                </p>
              </div>

              <div className="p-7 rounded-[24px] bg-white border border-[var(--ink)]/10 space-y-3 shadow-xs">
                <div className="h-11 w-11 rounded-2xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15 flex items-center justify-center">
                  <Terminal className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                  Mobile-First Quality
                </h3>
                <p className="text-sm text-[var(--slate)] leading-relaxed">
                  Every layout and form is tested on phones first and scales cleanly to desktop
                  screens.
                </p>
              </div>

              <div className="p-7 rounded-[24px] bg-white border border-[var(--ink)]/10 space-y-3 shadow-xs">
                <div className="h-11 w-11 rounded-2xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15 flex items-center justify-center">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                  Clear Communication
                </h3>
                <p className="text-sm text-[var(--slate)] leading-relaxed">
                  Direct WhatsApp and email updates with testable previews as features come
                  together.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
