import { notFound } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ProjectStatus } from "@/data/projects";
import { getPublicWorks } from "@/lib/firebase/works";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Sparkles,
  Layers,
  Cpu,
  Target,
  ShieldCheck,
  Smartphone,
  MessageCircle,
} from "lucide-react";

export const revalidate = 60;

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const works = await getPublicWorks();
  const slugs = works.map((project) => ({
    slug: project.slug,
  }));
  slugs.push({ slug: "fundraising-website" });
  return slugs;
}

export async function generateMetadata({ params }: CaseStudyProps) {
  const { slug } = await params;
  const works = await getPublicWorks();
  const project = works.find(
    (p) => p.slug === slug || (slug === "fundraising-website" && p.slug === "community-fund-portal")
  );
  if (!project) return { title: "Work Not Found | AiVstack" };

  return buildPageMetadata({
    title: `${project.title} | AiVstack Works`,
    description:
      project.shortDescription ||
      `${project.title} engineered by AiVstack in Iritty, Kannur, Kerala.`,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const works = await getPublicWorks();
  const project = works.find(
    (p) => p.slug === slug || (slug === "fundraising-website" && p.slug === "community-fund-portal")
  );

  if (!project) {
    notFound();
  }

  const currentIndex = works.findIndex((p) => p.slug === project.slug);
  const nextProject = works[(currentIndex + 1) % works.length];

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--indigo)]/10 border border-[var(--indigo)]/20 text-[var(--indigo)] text-xs font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Completed</span>
          </span>
        );
      case "In Development":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[var(--slate)] text-xs font-semibold border border-[var(--ink)]/12">
            <Clock className="h-3.5 w-3.5 text-[var(--indigo)]" />
            <span>In Development</span>
          </span>
        );
      case "Concept / Prototype":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[var(--slate)] text-xs font-semibold border border-[var(--ink)]/12">
            <Lightbulb className="h-3.5 w-3.5 text-[var(--indigo)]" />
            <span>Prototype</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[var(--ink)] text-xs font-semibold border border-[var(--ink)]/12">
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--indigo)]" />
            <span>{status}</span>
          </span>
        );
    }
  };

  const isMobileApp = project.category.toLowerCase().includes("mobile");

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1">
        {/* Back Link Bar */}
        <div className="border-b border-[var(--ink)]/10 bg-white py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--slate)] hover:text-[var(--indigo)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to all works</span>
            </Link>
          </div>
        </div>

        {/* Case Study Hero */}
        <section className="py-12 sm:py-16 md:py-20 bg-[var(--cloud)] border-b border-[var(--ink)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)] bg-white border border-[var(--indigo)]/20 px-3 py-1 rounded-full">
                  {project.category}
                </span>
                {getStatusBadge(project.projectStatus)}
                <span className="text-xs font-mono font-semibold text-[var(--slate)]">
                  {project.completionDate || "2026"}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                {project.title}
              </h1>

              <p className="text-base sm:text-xl text-[var(--slate)] leading-relaxed">
                {project.shortDescription}
              </p>

              {/* Meta Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[var(--ink)]/10 text-xs">
                <div>
                  <span className="block uppercase tracking-wider text-[var(--slate)] font-semibold">
                    Client / Type
                  </span>
                  <span className="font-heading text-sm font-bold text-[var(--ink)] mt-1 block">
                    {project.clientName || "AiVstack Delivery"}
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-wider text-[var(--slate)] font-semibold">
                    Timeline
                  </span>
                  <span className="font-heading text-sm font-bold text-[var(--ink)] mt-1 block">
                    {project.completionDate || "Ongoing"}
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-wider text-[var(--slate)] font-semibold">
                    Core Stack
                  </span>
                  <span className="font-heading text-sm font-bold text-[var(--ink)] mt-1 block">
                    {project.technologyStack.slice(0, 2).join(" • ")}
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-wider text-[var(--slate)] font-semibold">
                    Status
                  </span>
                  <span className="font-heading text-sm font-bold text-[var(--indigo)] mt-1 block">
                    {project.projectStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Case Study Breakdown */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Main Column */}
              <div className="lg:col-span-8 space-y-8">
                {/* Overview */}
                <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-7 sm:p-9 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                    <Layers className="h-4 w-4" />
                    <span>01. Project Overview</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
                    What We Built
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed whitespace-pre-line">
                    {project.overview}
                  </p>
                </div>

                {/* Challenge vs Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-7 space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-white border border-[var(--ink)]/10 text-[var(--indigo)] flex items-center justify-center">
                      <Target className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                      The Challenge
                    </h3>
                    <p className="text-sm text-[var(--slate)] leading-relaxed whitespace-pre-line">
                      {project.problem}
                    </p>
                  </div>

                  <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-7 space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-[var(--indigo)]/10 border border-[var(--indigo)]/15 text-[var(--indigo)] flex items-center justify-center">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[var(--ink)]">
                      The Solution
                    </h3>
                    <p className="text-sm text-[var(--slate)] leading-relaxed whitespace-pre-line">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-7 sm:p-9 space-y-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                    <Sparkles className="h-4 w-4" />
                    <span>02. Key Capabilities</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)]">
                    Features Delivered
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {project.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[var(--ink)]/10"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--indigo)] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium text-[var(--ink)]">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Screenshots Gallery */}
                {project.galleryImages && project.galleryImages.length > 0 && (
                  <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-7 sm:p-9 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[var(--ink)]/10">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                          <Smartphone className="h-4 w-4" />
                          <span>03. Interface Previews</span>
                        </div>
                        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1">
                          Product Screens
                        </h2>
                      </div>
                      <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white border border-[var(--ink)]/10 text-[var(--indigo)] text-xs font-semibold">
                        {project.galleryImages.length}{" "}
                        {project.galleryImages.length === 1 ? "Screen" : "Screens"}
                      </span>
                    </div>

                    <div
                      className={`grid gap-5 ${
                        isMobileApp
                          ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                          : "grid-cols-1 md:grid-cols-2"
                      }`}
                    >
                      {project.galleryImages.map((img, idx) => (
                        <div
                          key={idx}
                          className="group relative overflow-hidden rounded-[20px] border border-[var(--ink)]/10 bg-white hover:border-[var(--indigo)]/40 transition-colors"
                        >
                          <div
                            className={`${
                              isMobileApp ? "aspect-[9/19.5]" : "aspect-[16/10]"
                            } relative w-full overflow-hidden bg-[var(--cloud)]`}
                          >
                            <Image
                              src={img}
                              alt={`${project.title} screen ${idx + 1}`}
                              fill
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-103"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          </div>
                          <div className="p-2.5 text-center bg-white border-t border-[var(--ink)]/8">
                            <span className="text-xs font-semibold text-[var(--slate)]">
                              Screen #{idx + 1}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Sidebar */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                {project.qaMetrics && (
                  <div className="rounded-[24px] border border-[var(--ink)]/10 bg-[var(--cloud)] p-6 sm:p-7 space-y-4">
                    <div className="flex items-center gap-2.5 pb-4 border-b border-[var(--ink)]/10">
                      <ShieldCheck className="h-5 w-5 text-[var(--indigo)]" />
                      <div>
                        <h3 className="font-heading text-sm font-bold text-[var(--ink)]">
                          QA & Technical Summary
                        </h3>
                        <span className="text-[11px] font-semibold text-[var(--indigo)]">
                          Verified Build Report
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between py-1 border-b border-[var(--ink)]/10">
                        <span className="text-[var(--slate)]">Test Suites:</span>
                        <span className="font-semibold text-[var(--ink)]">
                          {project.qaMetrics.testSuites} Suites
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[var(--ink)]/10">
                        <span className="text-[var(--slate)]">Tests Passed:</span>
                        <span className="font-semibold text-[var(--indigo)]">
                          {project.qaMetrics.testsPassed} Passed
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[var(--ink)]/10">
                        <span className="text-[var(--slate)]">Failed Tests:</span>
                        <span className="font-semibold text-[var(--ink)]">
                          {project.qaMetrics.testsFailed}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[var(--ink)]/10">
                        <span className="text-[var(--slate)]">Analysis:</span>
                        <span className="font-semibold text-[var(--ink)]">
                          {project.qaMetrics.analyzeStatus}
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-[var(--slate)]">Stack:</span>
                        <span className="font-semibold text-[var(--ink)]">
                          {project.qaMetrics.flutterVersion ||
                            project.qaMetrics.frameworkVersion ||
                            "Production Stack"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-6 sm:p-7 space-y-4">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--slate)]">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologyStack.map((t: string) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-white border border-[var(--ink)]/10 text-[var(--ink)] text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Box */}
                <div className="rounded-[24px] bg-white border border-[var(--ink)]/12 p-7 text-[var(--ink)] space-y-4 shadow-xs">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                    Have a similar idea?
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[var(--ink)] leading-snug">
                    Let&apos;s build something tailored to your needs
                  </h3>
                  <p className="text-xs text-[var(--slate)] leading-relaxed">
                    Tell us about your project or message us directly on WhatsApp.
                  </p>
                  <div className="space-y-2.5 pt-1">
                    <Link
                      href={`/start-a-project?reference=${encodeURIComponent(project.title)}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] py-3 text-xs font-semibold text-white transition-colors"
                    >
                      <span>Start a Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <a
                      href="https://wa.me/918921202909"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-[var(--cloud)] hover:border-[var(--indigo)]/50 py-3 text-xs font-semibold text-[var(--ink)] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-[var(--indigo)]" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Project */}
            <div className="mt-16 pt-10 border-t border-[var(--ink)]/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--slate)] block mb-4">
                Next Work
              </span>
              <Link
                href={`/portfolio/${nextProject.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7 sm:p-8 rounded-[24px] bg-[var(--cloud)] border border-[var(--ink)]/10 hover:border-[var(--indigo)]/40 transition-colors"
              >
                <div>
                  <span className="text-xs font-semibold text-[var(--indigo)]">
                    {nextProject.category} • {nextProject.completionDate || "2026"}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1 group-hover:text-[var(--indigo)] transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--slate)] mt-2 max-w-xl">
                    {nextProject.shortDescription}
                  </p>
                </div>

                <div className="h-11 w-11 rounded-full bg-white border border-[var(--ink)]/10 group-hover:bg-[var(--indigo)] group-hover:text-white text-[var(--ink)] flex items-center justify-center transition-colors shrink-0">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
