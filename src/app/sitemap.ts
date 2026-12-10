import type { MetadataRoute } from "next";
import {
  SITE_URL,
  fetchAllCollegeSlugsForSitemap,
} from "@/lib/seo/college-loader";
import { fetchAllActiveAreaSlugs } from "@/lib/seo/area-pages";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/colleges`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/predictor`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/scholarship`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/credit-card`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const [colleges, activeAreas] = await Promise.all([
    fetchAllCollegeSlugsForSitemap(),
    fetchAllActiveAreaSlugs(),
  ]);

  const areaRoutes: MetadataRoute.Sitemap = activeAreas.map((area) => ({
    url: `${baseUrl}/colleges/location/${encodeURIComponent(area.slug)}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const collegeRoutes: MetadataRoute.Sitemap = colleges.map((c) => ({
    url: `${baseUrl}/colleges/${encodeURIComponent(c.slug.trim())}`,
    lastModified: c.created_at ? new Date(c.created_at) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...areaRoutes, ...collegeRoutes];
}
