import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Target, Compass, HeartHandshake, ShieldCheck, Cpu } from "lucide-react";

export const metadata = {
  title: "About Us | AiVstack — Software Studio in Kerala",
  description:
    "Learn about AiVstack, a software studio in Kerala, India building Custom Business Software, Website Design, Mobile App Development, AI Video Ads, and Wedding Invitation Websites.",
};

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
    <div className="flex min-h-screen flex-col bg-[var(--ink)] text-white">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[var(--ink)] text-white pt-14 pb-16 md:pt-20 md:pb-24 border-b border-white/10">
          <div
            className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full bg-[var(--indigo)]/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-[var(--violet)]/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[var(--card-dark)] px-4 py-1.5 text-xs font-semibold text-[var(--cyan)]">
                About AiVstack • Kerala, India
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                Your idea, built into{" "}
                <span className="text-[var(--cyan)]">software.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--muted-on-dark)] leading-relaxed">
                AiVstack is a software studio in Kerala, India. We build Custom Business Software,
                Website Design, Mobile App Development, AI Video Ads, and Wedding Invitation Websites
                for businesses, organizations, and founders.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-16 sm:py-20 bg-[var(--surface-alt)] border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-7 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 text-[var(--cyan)] border border-white/10 mb-5">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-white">Our Mission</h2>
                <p className="mt-3 text-[var(--muted-on-dark)] text-sm sm:text-base leading-relaxed">
                  To make practical, well-crafted software accessible to businesses and teams—turning
                  real operational bottlenecks into fast, reliable digital tools.
                </p>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-7 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--indigo)]/25 text-[var(--cyan)] border border-white/10 mb-5">
                  <Compass className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-white">Our Vision</h2>
                <p className="mt-3 text-[var(--muted-on-dark)] text-sm sm:text-base leading-relaxed">
                  To be a trusted software studio from Kerala known for calm collaboration, mobile-first
                  craft, and dependable long-term engineering.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 sm:py-20 bg-[var(--ink)] border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
                How We Work
              </span>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white">
                Our Core Principles
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--muted-on-dark)]">
                The standards we bring to every conversation, design, and release.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="rounded-[20px] border border-white/10 bg-[var(--card-dark)] p-6 sm:p-7 hover:border-[var(--cyan)]/40 transition-colors"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--indigo)]/25 text-[var(--cyan)] border border-white/10 mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--muted-on-dark)] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="py-16 sm:py-20 bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[24px] border border-white/10 bg-[var(--card-dark)] p-8 sm:p-12 lg:p-14">
              <div className="max-w-3xl">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
                  Engineering Standard
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-white">
                  Software built to work well on phones and desktops
                </h2>
                <div className="mt-5 space-y-4 text-sm sm:text-base text-[var(--muted-on-dark)] leading-relaxed">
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
