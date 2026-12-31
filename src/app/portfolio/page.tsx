import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { getPublicWorks } from "@/lib/firebase/works";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Our Works | Live Websites & Software — AiVstack",
  description:
    "Explore websites, custom business software, and mobile apps engineered by AiVstack in Iritty, Kannur, Kerala.",
  path: "/portfolio",
  keywords: [
    "AiVstack portfolio",
    "Websites built in Iritty Kannur",
    "Software projects Kerala",
  ],
});

export default async function PortfolioPage() {
  const works = await getPublicWorks();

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
                Our Works & Live Builds
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                Your idea, built into{" "}
                <span className="text-[var(--indigo)]">real products.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
                Explore websites, software platforms, and mobile applications designed and engineered
                by AiVstack. Tap any live build to visit directly.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 sm:py-20 bg-white">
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
