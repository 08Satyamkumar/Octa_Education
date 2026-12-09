import { cache } from "react";
import { supabaseAdmin } from "@/lib/supabase";
import { ADMISSION_YEAR, type CollegeFaqEntry, buildCollegeSpecificFaqs } from "./college-faqs";

export const SITE_URL = "https://www.octaeducations.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/iitdelhi_real.jpg`;
export { ADMISSION_YEAR, type CollegeFaqEntry, buildCollegeSpecificFaqs };

export interface SitemapCollegeEntry {
  slug: string;
  created_at: string | null;
}

/**
 * Normalizes a URL slug param into a lowercase trimmed slug string.
 */
export function normalizeCollegeSlug(slug?: string | null): string {
  try {
    return decodeURIComponent(slug || "").trim().toLowerCase();
  } catch {
    return String(slug || "").trim().toLowerCase();
  }
}

/**
 * Formats a slug into a readable title when no database display name exists.
 */
export function formatSlugToDisplayName(cleanSlug: string): string {
  if (!cleanSlug) return "College";
  return cleanSlug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Resolves a relative path or remote URL into an absolute HTTPS URL for SEO metadata and schemas.
 */
export function toAbsoluteSiteUrl(urlOrPath?: string | null): string {
  const raw = typeof urlOrPath === "string" ? urlOrPath.trim() : "";
  if (!raw) return DEFAULT_OG_IMAGE;
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  if (raw.startsWith("//")) return `https:${raw}`;
  return `${SITE_URL}${raw.startsWith("/") ? raw : `/${raw}`}`;
}

/**
 * Safely parses structured JSON stored inside the `colleges.description` column.
 */
export function parseCollegeDescription(rawDescription: unknown): Record<string, any> {
  if (!rawDescription) return {};
  if (typeof rawDescription === "object") {
    return rawDescription as Record<string, any>;
  }
  if (typeof rawDescription === "string") {
    const trimmed = rawDescription.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const parsed = JSON.parse(trimmed);
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch {
        return {};
      }
    }
  }
  return {};
}

/**
 * Server-side request-cached Supabase lookup for a college by slug.
 * Shared across `generateMetadata`, `CollegeLayout` JSON-LD, and SSR `page.tsx`.
 */
export const fetchCollegeRecordBySlug = cache(
  async (rawSlug: string): Promise<any | null> => {
    const cleanSlug = normalizeCollegeSlug(rawSlug);
    if (!cleanSlug) return null;

    try {
      const { data: exactMatch } = await supabaseAdmin
        .from("colleges")
        .select("*")
        .eq("slug", cleanSlug)
        .limit(1)
        .maybeSingle();

      if (exactMatch) {
        return exactMatch;
      }

      const { data: partialMatches } = await supabaseAdmin
        .from("colleges")
        .select("*")
        .ilike("slug", `%${cleanSlug}%`)
        .limit(1);

      if (partialMatches && partialMatches.length > 0) {
        return partialMatches[0];
      }
    } catch (error) {
      console.error("Server college fetch error:", error);
    }

    return null;
  }
);

/**
 * Fetches all public college slugs for dynamic XML sitemap generation.
 * Filters internal/special slugs in JS to avoid SQL LIKE `_` wildcard bugs.
 */
export async function fetchAllCollegeSlugsForSitemap(): Promise<SitemapCollegeEntry[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("colleges")
      .select("slug, created_at")
      .limit(5000);

    if (error) {
      console.error("Sitemap college fetch error:", error);
      return [];
    }

    if (!data || data.length === 0) return [];

    return data.filter(
      (row): row is SitemapCollegeEntry =>
        typeof row.slug === "string" &&
        row.slug.trim().length > 0 &&
        !row.slug.trim().startsWith("__")
    );
  } catch (error) {
    console.error("Sitemap college unexpected error:", error);
    return [];
  }
}
