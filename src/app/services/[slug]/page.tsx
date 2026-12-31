import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { SERVICES } from "@/data/services";
import { INITIAL_PROJECTS } from "@/data/projects";
import { buildFaqJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
  LifeBuoy,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Terminal,
  MessageCircle,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Bot,
  Palette,
  Video,
  Megaphone,
  LifeBuoy,
};

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | AiVstack" };

  return buildPageMetadata({
    title: `${service.title} in Iritty, Kannur, Kerala | AiVstack`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    keywords: [
      `${service.title} Iritty`,
      `${service.title} Kannur`,
      `${service.title} Kerala`,
      ...service.subServices.slice(0, 4),
    ],
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = buildServiceJsonLd(service);
  const serviceFaqJsonLd = buildFaqJsonLd(
    service.faqs.map((faq) => ({ q: faq.question, a: faq.answer }))
  );

  const Icon = ICON_MAP[service.iconName] || Globe;

  const relatedProjects = INITIAL_PROJECTS.filter(
    (p) =>
      p.category.toLowerCase().includes(service.title.split(" ")[0].toLowerCase()) ||
      service.capabilities.some((tech) => p.technologyStack.includes(tech))
  ).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--cloud)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {service.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceFaqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <Navbar />

      <main className="flex-1">
        {/* Navigation Breadcrumb */}
        <div className="border-b border-[var(--ink)]/10 bg-white py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--slate)] hover:text-[var(--indigo)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to all services</span>
            </Link>
          </div>
        </div>

        {/* Service Header */}
        <section className="py-12 sm:py-16 md:py-20 bg-[var(--cloud)] border-b border-[var(--ink)]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[var(--indigo)]/20 text-[var(--indigo)] text-xs font-semibold shadow-xs">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{service.tagline}</span>
                </div>

                <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight leading-tight">
                  {service.title}
                </h1>

                <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed max-w-2xl">
                  {service.fullDescription}
                </p>

                <div className="pt-6 border-t border-[var(--ink)]/10 space-y-4">
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--indigo)]">
                    What You Receive
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[var(--indigo)] shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-[var(--ink)]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Summary Card */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 rounded-[24px] border border-[var(--ink)]/10 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                    Engagement Summary
                  </span>
                  <div className="font-heading text-xl font-bold text-[var(--ink)] mt-1">
                    {service.title}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[var(--ink)]/10 text-xs font-medium text-[var(--slate)]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[var(--indigo)]" />
                      <span>Timeline:</span>
                    </span>
                    <span className="font-semibold text-[var(--ink)]">2 – 6 Weeks</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-[var(--indigo)]" />
                      <span>Ownership:</span>
                    </span>
                    <span className="font-semibold text-[var(--ink)]">100% Client Owned</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="h-4 w-4 text-[var(--indigo)]" />
                      <span>Support:</span>
                    </span>
                    <span className="font-semibold text-[var(--ink)]">Mobile + Desktop QA</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--ink)]/10">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--slate)] mb-2.5">
                    Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {service.capabilities.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-[var(--cloud)] border border-[var(--ink)]/10 text-[var(--ink)] text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Link
                    href={`/start-a-project?service=${service.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--indigo)] hover:bg-[var(--violet)] py-3.5 text-xs font-semibold text-white transition-colors"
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
        </section>

        {/* Related Portfolio */}
        {relatedProjects.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-b border-[var(--ink)]/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--indigo)]">
                    Related Work
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1">
                    Works built with this stack
                  </h2>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--indigo)] hover:underline"
                >
                  <span>All Works</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/portfolio/${p.slug}`}
                    className="group rounded-[20px] bg-[var(--cloud)] border border-[var(--ink)]/10 p-6 flex flex-col justify-between hover:border-[var(--indigo)]/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[var(--slate)] mb-2">
                        <span>{p.category}</span>
                        <span>{p.completionDate || "2026"}</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[var(--ink)] group-hover:text-[var(--indigo)] transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-xs text-[var(--slate)] mt-2 line-clamp-2">
                        {p.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[var(--ink)]/10 flex items-center justify-between text-xs font-semibold text-[var(--indigo)]">
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
