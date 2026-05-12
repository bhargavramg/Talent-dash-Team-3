import type { MetadataRoute } from "next";
import { companies } from "@/lib/data";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://talentdash.com";

/**
 * Dynamic sitemap including all main routes + all company profile pages.
 * Automatically regenerated at build time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const mainRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/companies`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/salaries`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/reviews`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/interviews`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
  ];

  const companyRoutes: MetadataRoute.Sitemap = companies.map((company) => ({
    url: `${BASE_URL}/companies/${company.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...mainRoutes, ...companyRoutes];
}
