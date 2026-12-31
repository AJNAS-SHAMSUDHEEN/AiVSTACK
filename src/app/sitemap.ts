import { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { getPublicWorks } from "@/lib/firebase/works";
import { getPublishedResources } from "@/lib/firebase/resources";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/resources",
    "/portfolio",
    "/process",
    "/contact",
    "/start-a-project",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/resources" || route === "/portfolio" ? ("daily" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/services" || route === "/resources" ? 0.9 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const [works, publishedResources] = await Promise.all([
    getPublicWorks(),
    getPublishedResources(),
  ]);

  const projectRoutes = works.map((project) => ({
    url: `${SITE_URL}/portfolio/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const resourceRoutes = publishedResources.map((resource) => ({
    url: `${SITE_URL}/resources/${resource.slug}`,
    lastModified: new Date(resource.updatedAt || resource.createdAt),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...resourceRoutes];
}
