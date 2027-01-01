import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Services | Software, Websites & Apps in Kannur & Kerala — AiVstack",
  description:
    "Website Design, Custom Business Software, Android & Flutter Mobile Apps, AI Automations, Branding, and Video Production by AiVstack across Kannur, Iritty, and all of Kerala.",
  path: "/services",
  keywords: [
    "Software company Kannur",
    "Website Design Kerala",
    "Website Design Iritty",
    "Custom Business Software Kerala",
    "Mobile App Development Kannur",
    "AI Automation Kerala",
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
