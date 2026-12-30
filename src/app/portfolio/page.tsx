import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { getPublicWorks } from "@/lib/firebase/works";

export const revalidate = 60;

export const metadata = {
  title: "Our Works | AiVstack",
  description:
    "Explore websites, software systems, and mobile apps engineered by AiVstack in Kerala, India.",
};

export default async function PortfolioPage() {
  const works = await getPublicWorks();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ink)] text-white">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="relative bg-[var(--ink)] text-white pt-14 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-white/10">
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
                Our Works & Live Builds
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                Your idea, built into{" "}
                <span className="text-[var(--cyan)]">real products.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--muted-on-dark)] leading-relaxed">
                Explore websites, software platforms, and mobile applications designed and engineered
                by AiVstack. Tap any live build to visit directly.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 sm:py-20 bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PortfolioGallery initialProjects={works} />
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
