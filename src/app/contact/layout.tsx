import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact AiVstack | Software & Website Studio in Iritty, Kannur",
  description:
    "Contact AiVstack in Iritty, Kannur, Kerala via WhatsApp (+91 8921202909), email (aivstack@gmail.com), or send a quick message for websites, apps, or custom software.",
  path: "/contact",
  keywords: [
    "Contact AiVstack",
    "Website designer Iritty Kannur",
    "Software developer Iritty",
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
