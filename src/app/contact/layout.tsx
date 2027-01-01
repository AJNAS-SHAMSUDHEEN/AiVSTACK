import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact AiVstack | Software & Website Studio in Kannur & Kerala",
  description:
    "Contact AiVstack in Iritty, Kannur, Kerala via WhatsApp (+91 8921202909) or email (aivstack@gmail.com) for custom websites, business software, mobile apps, and AI automations across Kerala.",
  path: "/contact",
  keywords: [
    "Contact AiVstack",
    "Website designer Kannur",
    "Website designer Iritty",
    "Software company Kerala",
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
