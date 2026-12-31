import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Info,
  MessageCircle,
  Play,
  Tag,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ResourceDetailClient } from "@/components/resources/ResourceDetailClient";
import {
  getPublishedResourceBySlug,
  getPublishedResources,
} from "@/lib/firebase/resources";
import { getResourceTypeLabel, getSafeUrl } from "@/lib/resources";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 60;

interface ResourceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const resources = await getPublishedResources();
  return resources.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ResourceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getPublishedResourceBySlug(slug);

  if (!resource) {
    return {
      title: "Resource Not Found | AiVstack",
    };
  }

  const ogImage = getSafeUrl(resource.coverImageUrl) || "/assets/images/og-image.png";

  return {
    title: `${resource.title} | Free Resources | AiVstack`,
    description: resource.summary,
    alternates: {
      canonical: `${SITE_URL}/resources/${resource.slug}`,
    },
    openGraph: {
      title: `${resource.title} | AiVstack Free Resources`,
      description: resource.summary,
      url: `${SITE_URL}/resources/${resource.slug}`,
      siteName: "AiVstack",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: resource.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${resource.title} | AiVstack`,
      description: resource.summary,
      images: [ogImage],
    },
  };
}

export default async function ResourceDetailPage({
  params,
}: ResourceDetailPageProps) {
  const { slug } = await params;
  const resource = await getPublishedResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  const safeCover = getSafeUrl(resource.coverImageUrl);
  const safeReelUrl = getSafeUrl(resource.reelUrl);
  const typeLabel = getResourceTypeLabel(resource.type);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1">
        {/* Top Back Bar */}
        <div className="border-b border-[var(--ink)]/10 bg-white py-4">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--slate)] hover:text-[var(--indigo)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all resources</span>
            </Link>

            {safeReelUrl && (
              <a
                href={safeReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] hover:border-[var(--indigo)]/50 px-4 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors"
              >
                <Play className="h-3.5 w-3.5 text-[var(--indigo)]" />
                <span>Watch the reel</span>
              </a>
            )}
          </div>
        </div>

        {/* Main Resource Container */}
        <section className="py-10 sm:py-16 bg-[var(--cloud)]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Header Info */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[var(--indigo)] px-3.5 py-1 text-xs font-semibold text-white">
                  {typeLabel}
                </span>
                {resource.tag && (
                  <span className="inline-flex items-center rounded-full border border-[var(--indigo)]/20 bg-white px-3.5 py-1 text-xs font-semibold text-[var(--indigo)]">
                    {resource.tag}
                  </span>
                )}
                {resource.keyword && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    <Tag className="h-3 w-3" />
                    <span>{resource.keyword}</span>
                  </span>
                )}
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                {resource.title}
              </h1>

              {resource.titleMl && (
                <p className="text-lg sm:text-2xl font-semibold text-[var(--indigo)] leading-snug">
                  {resource.titleMl}
                </p>
              )}

              <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                {resource.summary}
              </p>

              {resource.summaryMl && (
                <p className="text-sm text-[var(--slate)]/90 leading-relaxed">
                  {resource.summaryMl}
                </p>
              )}
            </div>

            {/* Optional Cover Image */}
            {safeCover && (
              <div className="overflow-hidden rounded-[24px] border border-[var(--ink)]/10 bg-white shadow-xs">
                <img
                  src={safeCover}
                  alt={`${resource.title} cover image`}
                  className="w-full max-h-[380px] object-cover"
                />
              </div>
            )}

            {/* Prominent Guide / Explanation (First Section Above Steps & Scripts) */}
            {resource.guide && resource.guide.trim().length > 0 && (
              <div className="rounded-[24px] border border-[var(--indigo)]/20 bg-white p-6 sm:p-9 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                  <BookOpen className="h-4 w-4" />
                  <span>How to Do This</span>
                </div>
                <p className="text-base sm:text-xl font-medium text-[var(--ink)] leading-relaxed whitespace-pre-line">
                  {resource.guide}
                </p>
              </div>
            )}

            {/* Numbered "How to use" Steps */}
            {resource.steps.length > 0 && (
              <div className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
                <h2 className="font-heading text-xl font-bold text-[var(--ink)]">
                  How to use
                </h2>
                <ol className="space-y-3.5">
                  {resource.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--indigo)] text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="text-sm sm:text-base text-[var(--ink)] pt-0.5 leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Interactive Type Content (Prompt / PDF / File / Link) */}
            <ResourceDetailClient resource={resource} />

            {/* Optional Reel Link & Honest Note */}
            {(safeReelUrl || resource.note) && (
              <div className="space-y-4">
                {resource.note && (
                  <div className="rounded-[20px] border border-[var(--ink)]/10 bg-white p-5 flex items-start gap-3">
                    <Info className="h-5 w-5 text-[var(--indigo)] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                        Note
                      </span>
                      <p className="text-sm text-[var(--slate)] leading-relaxed">
                        {resource.note}
                      </p>
                    </div>
                  </div>
                )}

                {safeReelUrl && (
                  <div>
                    <a
                      href={safeReelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white hover:border-[var(--indigo)]/50 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors"
                    >
                      <Play className="h-4 w-4 text-[var(--indigo)]" />
                      <span>Watch the reel</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Back Link */}
            <div className="pt-2">
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--indigo)] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to all resources</span>
              </Link>
            </div>

            {/* CTA Band (WhatsApp & Instagram) */}
            <div className="rounded-[24px] border border-[var(--ink)]/10 bg-white p-7 sm:p-10 space-y-5 shadow-xs">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                  AiVstack • Kerala, India
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)] leading-tight">
                  Want something custom built for your business?
                </h2>
                <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                  Message us on WhatsApp or follow our reels on Instagram for more tools and custom
                  software ideas.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="https://wa.me/918921202909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="https://instagram.com/aivstack_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] hover:border-[var(--indigo)]/50 px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-colors"
                >
                  <svg
                    className="h-4 w-4 text-[var(--indigo)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Follow @aivstack_</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
