import type { Metadata } from "next";
import "./globals.css";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import { SITE_URL, buildStudioJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AiVstack | Software, Websites & Apps in Kerala",
    template: "%s",
  },
  description:
    "AiVstack is a software, website, mobile app, and AI automation company based in Iritty, Kannur, Kerala — serving businesses across Kannur, Kozhikode, Kochi, and all of Kerala.",
  keywords: [
    "AiVstack",
    "Software company in Kannur",
    "Software company in Kerala",
    "Website developer Kannur",
    "Website design Kerala",
    "Website developer Iritty",
    "Software company Iritty",
    "Custom Business Software Kerala",
    "Mobile App Development Kerala",
    "Flutter developer Kerala",
    "AI Automation Kerala",
    "Wedding Invitation Websites Kerala",
  ],
  authors: [{ name: "AiVstack" }],
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "AiVstack | Software, Websites & Apps in Kerala",
    description:
      "Your idea, built into reliable software. Website Design, Custom Business Software, Mobile Apps, and AI Automations from Iritty, Kannur, Kerala.",
    url: SITE_URL,
    siteName: "AiVstack",
    images: [
      {
        url: "/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "AiVstack | Software, Websites & Apps in Kerala",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AiVstack | Software, Websites & Apps in Kerala",
    description:
      "Software & web development studio in Iritty, Kannur, Kerala building custom software, websites, mobile apps, and AI automations.",
    images: ["/assets/images/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/assets/icons/favicon.ico" },
      { url: "/assets/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/assets/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const studioJsonLd = buildStudioJsonLd();

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Noto+Sans+Malayalam:wght@400;600;700&family=Sora:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(studioJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[var(--cloud)] text-[var(--ink)] selection:bg-[var(--indigo)] selection:text-white">
        <div className="flex min-h-full flex-col">{children}</div>
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
