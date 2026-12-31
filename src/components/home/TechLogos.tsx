"use client";

import { MotionReveal } from "@/components/ui/MotionReveal";

export function TechLogos() {
  const TECHS = [
    { name: "Next.js", tag: "Web Apps" },
    { name: "React", tag: "Frontend" },
    { name: "TypeScript", tag: "Type Safety" },
    { name: "Flutter", tag: "Mobile Apps" },
    { name: "Dart", tag: "Cross-Platform" },
    { name: "Python", tag: "FastAPI & AI" },
    { name: "Firestore", tag: "Realtime DB" },
    { name: "PostgreSQL", tag: "Relational DB" },
    { name: "SQLite", tag: "Offline Storage" },
    { name: "Tailwind CSS", tag: "UI Systems" },
    { name: "Docker", tag: "Deployment" },
  ];

  return (
    <section className="py-10 sm:py-12 bg-white/75 backdrop-blur-[2px] border-b border-[var(--ink)]/10 overflow-hidden">
      <MotionReveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--slate)]">
            Technologies We Build With
          </span>
        </div>

        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee-left flex items-center gap-4 sm:gap-5">
            {[...TECHS, ...TECHS].map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-2xl border border-[var(--ink)]/10 bg-[var(--cloud)]/90 px-5 py-3 hover:border-[var(--indigo)]/40 transition-colors shrink-0"
              >
                <span className="font-heading font-bold text-sm sm:text-base text-[var(--ink)] tracking-tight">
                  {tech.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--indigo)]/10 text-[var(--indigo)] font-semibold border border-[var(--indigo)]/15">
                  {tech.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
