import type { Metadata } from "next";
import { SERVICES, ServiceCategory } from "@/data/services";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aivstack.in"
).replace(/\/+$/, "");

export const STUDIO_NAME = "AiVstack";
export const STUDIO_LOCATION_SHORT = "Iritty, Kannur, Kerala";
export const STUDIO_LOCATION_FULL = "Iritty, Kannur, Kerala, India";

export const SERVICE_AREAS_KERALA = [
  "Iritty",
  "Kannur",
  "Thalassery",
  "Taliparamba",
  "Kozhikode",
  "Kochi",
  "Thrissur",
  "Thiruvananthapuram",
  "Malappuram",
  "Kerala",
  "India",
];

export const HOME_FAQS = [
  {
    q: "Which software company builds custom websites and business software in Kannur and across Kerala?",
    a: "AiVstack (aivstack.in) is a software and web development studio based in Iritty, Kannur, Kerala. We serve businesses across Kannur, Kozhikode, Kochi, Thrissur, and all of Kerala—building custom websites, billing and ERP/CRM software, Android and iOS mobile apps, and AI automations.",
  },
  {
    q: "What services does AiVstack provide for growing businesses in Kerala?",
    a: "AiVstack offers six core services: Web Development (business websites, e-commerce, booking portals, wedding invitation websites), Software & App Development (Android, Flutter apps, ERP, CRM, custom admin dashboards), AI & Workflow Automation (AI chatbots, Python automation, Gemini/OpenAI integrations), Graphic Design & Branding, Video & AI Ad Production, and Digital Marketing.",
  },
  {
    q: "What technologies does AiVstack use to build fast websites and apps?",
    a: "We engineer web platforms with Next.js, React, and TypeScript for high speed and SEO; cross-platform Android and iOS apps with Flutter and Dart; backend APIs and AI pipelines with Python and FastAPI; and reliable databases using PostgreSQL, Cloud Firestore, and SQLite.",
  },
  {
    q: "How does AiVstack's Talk, Plan, Build, Launch process work?",
    a: "We start by talking through your business goals directly on WhatsApp (+91 8921202909) or email, map out a clear scope and architecture plan, build in testable milestones, and launch after thorough mobile and desktop verification.",
  },
  {
    q: "Can AiVstack build offline-first mobile apps and custom business tools?",
    a: "Yes. We build custom offline-first Android and Flutter apps using SQLite local storage as well as real-time cloud-synced billing, fundraising, and management dashboards tailored to your exact business workflow.",
  },
  {
    q: "Who owns the source code and design assets after launch, and do you offer support?",
    a: "Clients receive full ownership of their custom source code, databases, and design assets after launch, along with ongoing deployment, maintenance, and feature updates from our direct engineering team.",
  },
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/assets/images/og-image.png",
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: STUDIO_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_IN",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildStudioJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: STUDIO_NAME,
        alternateName: ["AiVstack Kerala", "AiVstack Software Studio"],
        url: SITE_URL,
        logo: `${SITE_URL}/assets/icons/icon-512.png`,
        image: `${SITE_URL}/assets/images/og-image.png`,
        description:
          "AiVstack is a software, website, mobile app, and AI automation development studio in Iritty, Kannur, serving clients across Kannur, Kozhikode, Kochi, and all of Kerala.",
        email: "aivstack@gmail.com",
        telephone: "+91-8921202909",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8921202909",
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Malayalam"],
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Iritty",
          addressRegion: "Kannur, Kerala",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.9888,
          longitude: 75.6761,
        },
        areaServed: [
          { "@type": "City", name: "Iritty" },
          { "@type": "City", name: "Kannur" },
          { "@type": "City", name: "Thalassery" },
          { "@type": "City", name: "Kozhikode" },
          { "@type": "City", name: "Kochi" },
          { "@type": "City", name: "Thrissur" },
          { "@type": "City", name: "Thiruvananthapuram" },
          { "@type": "State", name: "Kerala" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Custom Business Software",
          "Website Design and Development",
          "Next.js Web Applications",
          "Android and Flutter Mobile Apps",
          "AI Chatbots and Workflow Automation",
          "ERP and CRM Systems",
          "Wedding Invitation Websites",
        ],
        sameAs: ["https://instagram.com/aivstack_", "https://wa.me/918921202909"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software, Web, App & AI Services in Kerala",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDescription,
              url: `${SITE_URL}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: STUDIO_NAME,
        description:
          "Software, Websites, Mobile Apps & AI Automation Studio in Iritty, Kannur, Kerala.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: ["en-IN", "ml-IN"],
      },
    ],
  };
}

export function buildFaqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildServiceJsonLd(service: ServiceCategory) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: SERVICE_AREAS_KERALA,
    serviceType: service.subServices,
  };
}
