import { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { INITIAL_PROJECTS } from "@/data/projects";
import { getPublishedResources } from "@/lib/firebase/resources";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://aivstack.com";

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
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/resources" ? ("daily" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/resources" ? 0.9 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const projectRoutes = INITIAL_PROJECTS.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const publishedResources = await getPublishedResources();
  const resourceRoutes = publishedResources.map((resource) => ({
    url: `${baseUrl}/resources/${resource.slug}`,
    lastModified: new Date(resource.updatedAt || resource.createdAt),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...resourceRoutes];
}
