import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Services | Website Design, Software & Mobile Apps — AiVstack",
  description:
    "Explore Website Design, Custom Business Software, Mobile App Development, AI Automations, and Branding services built in Iritty, Kannur, Kerala.",
  path: "/services",
  keywords: [
    "Website Design Iritty",
    "Custom Business Software Kannur",
    "Mobile App Development Kerala",
    "AI Automation Kerala",
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
