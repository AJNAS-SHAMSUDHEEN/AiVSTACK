import { NextResponse } from "next/server";
import { SERVICES } from "@/data/services";
import { getPublicWorks } from "@/lib/firebase/works";
import { getPublishedResources } from "@/lib/firebase/resources";
import { SITE_URL, STUDIO_NAME } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const [works, resources] = await Promise.all([
    getPublicWorks().catch(() => []),
    getPublishedResources().catch(() => []),
  ]);

  const serviceLines = SERVICES.map(
    (s) => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.shortDescription}`
  ).join("\n");

  const workLines = works
    .slice(0, 12)
    .map(
      (w) =>
        `- [${w.title}](${SITE_URL}/portfolio/${w.slug}) (${w.category}): ${w.shortDescription}`
    )
    .join("\n");

  const resourceLines = resources
    .slice(0, 12)
    .map(
      (r) => `- [${r.title}](${SITE_URL}/resources/${r.slug}): ${r.summary}`
    )
    .join("\n");

  const body = `# ${STUDIO_NAME}

> Software, Websites, Mobile Apps & AI Automation Studio in Iritty, Kannur — serving businesses across Kerala and worldwide.

${STUDIO_NAME} (${SITE_URL}) designs and engineers custom business software, high-speed websites, Android and iOS mobile applications, AI chatbots and workflow automations, brand identities, AI video ads, and custom wedding invitation websites.

## Key Facts
- Studio Name: ${STUDIO_NAME}
- Location: Iritty, Kannur, Kerala, India
- Service Areas: Iritty, Kannur, Kozhikode, Kochi, Thrissur, Thiruvananthapuram, across Kerala & remote worldwide
- Website: ${SITE_URL}
- Email: aivstack@gmail.com
- Phone / WhatsApp: +91 8921202909 (https://wa.me/918921202909)
- Instagram: https://instagram.com/aivstack_
- Process: Talk, Plan, Build, Launch

## Core Services
${serviceLines}

## Main Pages
- [Home](${SITE_URL}): Studio overview, services, works, and direct consultation
- [About Us](${SITE_URL}/about): Engineering philosophy and Kerala studio profile
- [All Services](${SITE_URL}/services): Detailed breakdown of software, web, app, and AI services
- [Our Works](${SITE_URL}/portfolio): Live websites, custom software, and mobile app case studies
- [Our Process](${SITE_URL}/process): Talk, Plan, Build, and Launch workflow
- [Free Resources](${SITE_URL}/resources): Free AI prompts, templates, guides, and tools
- [Contact](${SITE_URL}/contact): Direct WhatsApp, email, and project inquiry form
- [Start a Project](${SITE_URL}/start-a-project): Guided project quote brief

## Featured Works
${workLines}

## Free Resources
${resourceLines}
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
