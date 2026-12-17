import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { agencyProjects } from "@/lib/projects-data";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;

  const staticRoutes = [
    "",
    "/services",
    "/portfolio",
    "/about",
    "/contact",
    "/blog",
    "/careers",
    "/careers/freelance-software-sales-executive",
    "/solutions/sales-management",
    "/solutions/shop-management",
    "/solutions/ecommerce",
    "/solutions/hrm",
  ].map((route) => ({
    url: `${baseUrl}${route === "" ? "/" : `${route}/`}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectRoutes = agencyProjects
    .filter((project) => project.caseStudyHref)
    .map((project) => ({
      url: `${baseUrl}${project.caseStudyHref}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...blogRoutes, ...projectRoutes];
}
