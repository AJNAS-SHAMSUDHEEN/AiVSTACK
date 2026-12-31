import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Process | Talk, Plan, Build & Launch — AiVstack",
  description:
    "See how AiVstack works step by step — Talk, Plan, Build, and Launch — to deliver reliable websites, business software, and mobile apps.",
  path: "/process",
  keywords: ["Software development process", "Web design workflow Kerala", "AiVstack process"],
});

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
