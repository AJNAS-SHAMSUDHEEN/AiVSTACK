"use client";

import { ClientLogo, getSafeLogoSrc } from "@/lib/firebase/clients";
import { getSafeUrl } from "@/lib/resources";
import { MotionReveal } from "@/components/ui/MotionReveal";

function expandRow(items: ClientLogo[], minItems = 8): ClientLogo[] {
  if (items.length === 0) return [];
  const row: ClientLogo[] = [];
  while (row.length < minItems) {
    row.push(...items);
  }
  return row;
}

function LogoTile({ logo }: { logo: ClientLogo }) {
  const safeSrc = getSafeLogoSrc(logo.logoUrl);
  const safeSite = getSafeUrl(logo.websiteUrl);
  if (!safeSrc) return null;

  const content = (
    <div className="flex items-center justify-center h-20 w-44 sm:w-52 rounded-2xl border border-[var(--ink)]/10 bg-white px-6 py-3.5 shadow-[0_6px_20px_rgba(11,16,32,0.04)] hover:border-[var(--indigo)]/35 transition-colors shrink-0">
      <img
        src={safeSrc}
        alt={`${logo.name} logo`}
        loading="lazy"
        className="max-h-11 max-w-full w-auto object-contain"
      />
    </div>
  );

  if (safeSite) {
    return (
      <a
        href={safeSite}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={logo.name}
        className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--indigo)] rounded-2xl"
      >
        {content}
      </a>
    );
  }

  return content;
}

export function ClientLogosSection({ logos }: { logos: ClientLogo[] }) {
  if (!logos || logos.length === 0) {
    return null;
  }

  const row1Base = expandRow(logos, 7);
  const shifted =
    logos.length > 1
      ? [...logos.slice(Math.ceil(logos.length / 2)), ...logos.slice(0, Math.ceil(logos.length / 2))]
      : logos;
  const row2Base = expandRow(shifted, 7);

  return (
    <section
      id="our-clients"
      className="py-10 sm:py-14 bg-white/80 backdrop-blur-[2px] border-b border-[var(--ink)]/10 overflow-hidden"
    >
      <MotionReveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-7">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--indigo)]">
            <span className="h-px w-6 bg-[var(--indigo)]/40" />
            <span>Our Clients</span>
            <span className="h-px w-6 bg-[var(--indigo)]/40" />
          </div>
        </div>

        <div className="space-y-4">
          {/* Row 1: Right to Left */}
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee-left hover:[animation-play-state:paused] flex items-center gap-4 sm:gap-5">
              {[...row1Base, ...row1Base].map((logo, idx) => (
                <LogoTile key={`r1-${logo.id}-${idx}`} logo={logo} />
              ))}
            </div>
          </div>

          {/* Row 2: Left to Right */}
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee-right hover:[animation-play-state:paused] flex items-center gap-4 sm:gap-5">
              {[...row2Base, ...row2Base].map((logo, idx) => (
                <LogoTile key={`r2-${logo.id}-${idx}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
