import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ResourcesCatalog } from "@/components/resources/ResourcesCatalog";
import { getPublishedResources } from "@/lib/firebase/resources";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Free Resources | AiVstack",
  description:
    "Free AI prompts, PDFs, templates, files, and useful links shared by AiVstack on Instagram Reels.",
  alternates: {
    canonical: `${SITE_URL}/resources`,
  },
  openGraph: {
    title: "Free Resources | AiVstack",
    description:
      "Free AI prompts, PDFs, templates, files, and useful links shared by AiVstack on Instagram Reels.",
    url: `${SITE_URL}/resources`,
    siteName: "AiVstack",
    images: [
      {
        url: "/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Free Resources — AiVstack",
      },
    ],
    type: "website",
  },
};

export default async function ResourcesPage() {
  const resources = await getPublishedResources();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="relative overflow-hidden bg-[var(--cloud)] pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-[var(--ink)]/10">
          <div
            className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full bg-[var(--indigo)]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-[var(--violet)]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center rounded-full border border-[var(--indigo)]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[var(--indigo)] shadow-xs">
                AiVstack Instagram Reels Drops
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                Free Resources
              </h1>
              <p className="text-base sm:text-lg text-[var(--indigo)] font-medium leading-relaxed">
                ഇൻസ്റ്റാഗ്രാം റീലുകളിൽ നമ്മൾ ഷെയർ ചെയ്യുന്ന പ്രോംപ്റ്റുകളും PDF-കളും ടൂളുകളും ഫ്രീയായി ഇവിടെ നിന്ന് എടുക്കാം.
              </p>
              <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                Tap any card below to copy the prompt, download the file, or open the tool
                immediately—no login required.
              </p>
            </div>
          </div>
        </section>

        {/* Catalog */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ResourcesCatalog initialResources={resources} />
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
