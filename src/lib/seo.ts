import type { Metadata } from "next";
import { SERVICES, ServiceCategory } from "@/data/services";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aivstack.in"
).replace(/\/+$/, "");

export const STUDIO_NAME = "AiVstack";
export const STUDIO_LOCATION_SHORT = "Iritty, Kannur, Kerala";
export const STUDIO_LOCATION_FULL = "Iritty, Kannur, Kerala, India";

export const HOME_FAQS = [
  {
    q: "Does AiVstack build websites and software for businesses in Iritty, Kannur, and across Kerala?",
    a: "Yes. Based in Iritty, Kannur, Kerala, we build custom websites, business and billing software, mobile apps, and AI automations for local businesses, clinics, shops, educational institutions, and companies across Kannur, Kerala, and worldwide.",
  },
  {
    q: "What technologies does AiVstack use to build products?",
    a: "We work with Next.js, React, and TypeScript for fast web platforms; Flutter and Dart for cross-platform Android and iOS apps; Python and FastAPI for backend APIs and automation; and PostgreSQL, Firestore, or SQLite depending on your product needs.",
  },
  {
    q: "How does your Talk, Plan, Build, Launch process work?",
    a: "We start by talking through your goals, agree on a clear plan and feature scope, build in regular testable milestones, and launch after thorough checks across mobile and desktop devices.",
  },
  {
    q: "Can you build offline-first mobile apps?",
    a: "Yes. For example, our Personal Money Manager app stores data locally on the device using SQLite so users can track transactions reliably even without an active internet connection.",
  },
  {
    q: "Who owns the source code and design assets after launch?",
    a: "You receive full ownership of the custom source code, databases, and design assets produced for your project.",
  },
  {
    q: "Do you provide support after the website or app goes live?",
    a: "Yes. We help with deployment, updates, bug fixes, and new feature additions after launch so your software keeps running smoothly.",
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
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: STUDIO_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/assets/icons/icon-512.png`,
        image: `${SITE_URL}/assets/images/og-image.png`,
        description:
          "AiVstack is a software and web development studio in Iritty, Kannur, Kerala building custom business software, websites, Android & iOS mobile apps, AI automations, and wedding invitation websites.",
        email: "aivstack@gmail.com",
        telephone: "+91-8921202909",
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
          { "@type": "AdministrativeArea", name: "Kannur" },
          { "@type": "State", name: "Kerala" },
          { "@type": "Country", name: "India" },
        ],
        sameAs: ["https://instagram.com/aivstack_"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software & Digital Services",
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
    areaServed: ["Iritty", "Kannur", "Kerala", "India"],
    serviceType: service.subServices,
  };
}
