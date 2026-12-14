"use client";

export function TechLogos() {
  const TECHS = [
    { name: "Next.js", tag: "Web Apps" },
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
    <section className="py-10 bg-[var(--ink)]/75 border-b border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-on-dark)]">
          Technologies We Work With
        </span>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee-left flex items-center gap-10 sm:gap-14">
          {[...TECHS, ...TECHS].map((tech, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 opacity-85 hover:opacity-100 transition-opacity cursor-default shrink-0"
            >
              <span className="font-heading font-bold text-base sm:text-lg text-white tracking-tight">
                {tech.name}
              </span>
              <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--card-dark)] text-[var(--cyan)] font-semibold border border-white/10">
                {tech.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
