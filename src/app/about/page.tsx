import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Target, Compass, HeartHandshake, ShieldCheck, Cpu } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us | AiVstack — Software Studio in Iritty, Kannur, Kerala",
  description:
    "Learn about AiVstack, a software and website studio in Iritty, Kannur, Kerala building Custom Business Software, Website Design, Mobile App Development, AI Video Ads, and Wedding Invitation Websites.",
  path: "/about",
  keywords: [
    "About AiVstack",
    "Software studio Iritty Kannur",
    "Web developer Kerala",
  ],
});

export default function AboutPage() {
  const VALUES = [
    {
      icon: Cpu,
      title: "Clean Engineering",
      description:
        "We build software using reliable, typed technologies that stay fast, maintainable, and easy to extend as your business grows.",
    },
    {
      icon: Target,
      title: "Built Around Your Idea",
      description:
        "Every screen, workflow, and database table is designed for your actual users and daily business needs.",
    },
    {
      icon: HeartHandshake,
      title: "Direct Collaboration",
      description:
        "You talk directly with the team building your product—with clear weekly updates and honest advice.",
    },
    {
      icon: ShieldCheck,
      title: "Dependable Delivery",
      description:
        "We agree on clear scope and realistic timelines before building, and we support your product after launch.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[var(--cloud)] text-[var(--ink)] pt-14 pb-16 md:pt-20 md:pb-24 border-b border-[var(--ink)]/10">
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
                About AiVstack • Iritty, Kannur, Kerala
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                Your idea, built into{" "}
                <span className="text-[var(--indigo)]">software.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
                AiVstack is a software studio based in Iritty, Kannur, Kerala. We build Custom
                Business Software, Website Design, Mobile App Development, AI Video Ads, and Wedding
                Invitation Websites for local businesses, organizations, and founders across Kerala
                and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-16 sm:py-20 bg-white border-b border-[var(--ink)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-7 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15 mb-5">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[var(--ink)]">Our Mission</h2>
                <p className="mt-3 text-[var(--slate)] text-sm sm:text-base leading-relaxed">
                  To make practical, well-crafted software accessible to businesses and teams—turning
                  real operational bottlenecks into fast, reliable digital tools.
                </p>
              </div>

              <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-7 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15 mb-5">
                  <Compass className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[var(--ink)]">Our Vision</h2>
                <p className="mt-3 text-[var(--slate)] text-sm sm:text-base leading-relaxed">
                  To be a trusted software studio from Kerala known for calm collaboration, mobile-first
                  craft, and dependable long-term engineering.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 sm:py-20 bg-[var(--cloud)] border-b border-[var(--ink)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--indigo)]">
                How We Work
              </span>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[var(--ink)]">
                Our Core Principles
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--slate)]">
                The standards we bring to every conversation, design, and release.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <MotionReveal key={val.title} delay={idx * 0.06}>
                    <div
                      className="h-full rounded-[20px] border border-[var(--ink)]/10 bg-white p-6 sm:p-7 hover:border-[var(--indigo)]/40 hover:-translate-y-1 transition-all duration-300 shadow-xs"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--indigo)]/10 text-[var(--indigo)] border border-[var(--indigo)]/15 mb-5">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[var(--ink)]">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[var(--slate)] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-8 sm:p-12 lg:p-14">
              <div className="max-w-3xl">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--indigo)]">
                  Engineering Standard
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-[var(--ink)]">
                  Software built to work well on phones and desktops
                </h2>
                <div className="mt-5 space-y-4 text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                  <p>
                    At AiVstack, we avoid shortcuts that create headaches later. Good software is
                    more than a nice layout—it loads quickly on mobile networks, keeps data safe,
                    and feels easy for your team and customers to use every day.
                  </p>
                  <p>
                    Whether we are building custom business software, a company website, a Flutter
                    mobile app, or AI video ads, you get direct communication and full ownership of
                    what we build.
                  </p>
                </div>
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
