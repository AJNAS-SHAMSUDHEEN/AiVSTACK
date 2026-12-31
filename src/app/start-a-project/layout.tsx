import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Start a Project | Get a Quote — AiVstack",
  description:
    "Share your website, mobile app, custom business software, or AI automation requirements with AiVstack in Iritty, Kannur, Kerala.",
  path: "/start-a-project",
  keywords: ["Website quote Kerala", "Start software project Iritty", "AiVstack quote"],
});

export default function StartProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
