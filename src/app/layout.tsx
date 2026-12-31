import type { Metadata } from "next";
import "./globals.css";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://aivstack.com"),
  title: "AiVstack | Software, Websites & Apps in Kerala",
  description:
    "AiVstack is a software studio in Kerala, India. Your idea, built into software — Custom Business Software, Website Design, Mobile App Development, AI Video Ads, and Wedding Invitation Websites.",
  keywords: [
    "AiVstack",
    "Software studio Kerala",
    "Custom Business Software",
    "Website Design Kerala",
    "Mobile App Development",
    "AI Video Ads",
    "Wedding Invitation Websites",
  ],
  authors: [{ name: "AiVstack" }],
  openGraph: {
    title: "AiVstack | Software, Websites & Apps in Kerala",
    description:
      "Your idea, built into software. Custom Business Software, Website Design, Mobile App Development, and AI Video Ads from Kerala, India.",
    url: "https://aivstack.com",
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
      "Your idea, built into software. A software studio in Kerala, India building custom software, websites, mobile apps, and AI video ads.",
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
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Noto+Sans+Malayalam:wght@400;600;700&family=Sora:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[var(--cloud)] text-[var(--ink)] selection:bg-[var(--indigo)] selection:text-white">
        <div className="flex min-h-full flex-col">
          {children}
        </div>
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
