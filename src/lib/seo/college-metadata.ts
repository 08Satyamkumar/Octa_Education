import type { Metadata } from "next";
import {
  ADMISSION_YEAR,
  SITE_URL,
  formatSlugToDisplayName,
  parseCollegeDescription,
  toAbsoluteSiteUrl,
} from "./college-loader";

/**
 * Generates Next.js SEO metadata (title, description, canonical, OpenGraph, Twitter, keywords)
 * for any college detail page.
 */
export function buildCollegeMetadata(
  cleanSlug: string,
  college: any | null
): Metadata {
  const canonicalUrl = `${SITE_URL}/colleges/${cleanSlug}`;

  if (!college) {
    const formattedName = formatSlugToDisplayName(cleanSlug);
    const title = `${formattedName} - Admission ${ADMISSION_YEAR}, Fees, Courses, Cutoff & Placement | Octa Education`;
    const description = `Explore verified admission process ${ADMISSION_YEAR}, fee structure, placement packages, courses, cutoff ranks, and student reviews for ${formattedName} on Octa Education.`;

    return {
      title,
      description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: "Octa Education",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  const descObj = parseCollegeDescription(college.description);
  const collegeName: string =
    descObj.name || college.name || formatSlugToDisplayName(cleanSlug);
  const city: string = descObj.city || college.city || "Delhi NCR";
  const state: string = descObj.state || college.state || "India";
  const location: string = descObj.location || college.location || city;
  const rating = descObj.rating || college.rating || 4.5;
  const highestPackage: string =
    descObj.highestPackage || descObj.highest_package || "Top Packages";
  const avgPackage: string =
    descObj.averagePackage || descObj.average_package || "";
  const rawFees: string = descObj.totalFees || college.tuition_fees || "";
  const tuitionFees =
    rawFees && rawFees !== "N/A" && rawFees !== "Contact College" ? rawFees : "";

  const title = `${collegeName} (${city}) - Admission ${ADMISSION_YEAR}, Fees, Placements, Cutoff & Ranking | Octa Education`;
  const description = `${collegeName}, ${city}, ${state} Admission ${ADMISSION_YEAR}. Check verified fee structure (${tuitionFees || "Course-wise Fees"}), placement stats (${highestPackage}${avgPackage ? `, Avg: ${avgPackage}` : ""}), NIRF rank, courses, and student rating (${rating}/5) on Octa Education.`;
  const ogImage = toAbsoluteSiteUrl(college.image_url || descObj.image);

  const keywordSet = new Set<string>([
    collegeName,
    `${collegeName} admission ${ADMISSION_YEAR}`,
    `${collegeName} fees ${ADMISSION_YEAR}`,
    `${collegeName} placement packages`,
    `${collegeName} cutoff`,
    `${collegeName} courses`,
    `${collegeName} ${city}`,
    `colleges in ${city}`,
    ...(location && location !== city ? [`colleges in ${location}`] : []),
    `top colleges in ${state}`,
    "octa education",
    "bihar student credit card approved colleges",
  ]);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Octa Education",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: collegeName,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    keywords: Array.from(keywordSet),
  };
}
