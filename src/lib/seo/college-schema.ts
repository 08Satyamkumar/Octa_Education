import {
  ADMISSION_YEAR,
  SITE_URL,
  type CollegeFaqEntry,
  buildCollegeSpecificFaqs,
  formatSlugToDisplayName,
  parseCollegeDescription,
  toAbsoluteSiteUrl,
} from "./college-loader";

function stripSimpleMarkup(text: string): string {
  return text
    .replace(/<[^>]+>/g, " ")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function extractNumericRatingCount(rawCount: unknown): string {
  if (typeof rawCount === "number" && Number.isFinite(rawCount) && rawCount > 0) {
    return String(Math.round(rawCount));
  }
  if (typeof rawCount === "string") {
    const match = rawCount.match(/\d+/);
    if (match && Number(match[0]) > 0) {
      return match[0];
    }
  }
  return "148";
}

function sanitizeFaqList(
  items: unknown,
  cleanSlug: string
): CollegeFaqEntry[] {
  if (!Array.isArray(items)) return [];
  const isIITDelhiSlug = cleanSlug === "iit-delhi";
  const seen = new Set<string>();
  const result: CollegeFaqEntry[] = [];

  for (const item of items) {
    const q = typeof item?.question === "string" ? stripSimpleMarkup(item.question) : "";
    const a = typeof item?.answer === "string" ? stripSimpleMarkup(item.answer) : "";
    if (!q || !a) continue;

    // Guard against stale IIT Delhi fallback FAQs saved onto non-IIT Delhi records
    if (!isIITDelhiSlug && /\bIIT Delhi\b/i.test(q)) {
      continue;
    }

    const key = q.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ question: q, answer: a });

    if (result.length >= 10) break;
  }

  return result;
}

/**
 * Builds the combined JSON-LD structured data graph (`CollegeOrUniversity`, `BreadcrumbList`, and `FAQPage`)
 * for rich Google Search snippets.
 */
export function buildCollegeJsonLd(cleanSlug: string, college: any | null) {
  const descObj = parseCollegeDescription(college?.description);
  const collegeName: string =
    descObj.name || college?.name || formatSlugToDisplayName(cleanSlug);
  const city: string = descObj.city || college?.city || "Delhi NCR";
  const state: string = descObj.state || college?.state || "India";
  const ratingValue = descObj.rating || college?.rating || 4.5;
  const ratingCount = extractNumericRatingCount(descObj.ratingCount);
  const imageUrl = toAbsoluteSiteUrl(college?.image_url || descObj.image);
  const canonicalUrl = `${SITE_URL}/colleges/${cleanSlug}`;

  const summaryDescription =
    (typeof descObj.description === "string" && descObj.description.trim()) ||
    (typeof college?.description === "string" &&
    !college.description.trim().startsWith("{")
      ? college.description.trim()
      : `${collegeName}, ${city}, ${state} — Admission ${ADMISSION_YEAR}, fees, courses, cutoff, placements, rankings, and student reviews on Octa Education.`);

  const customFaqs = sanitizeFaqList(
    descObj.faqsArticle?.faqs?.length > 0
      ? descObj.faqsArticle.faqs
      : descObj.faqs,
    cleanSlug
  );

  const faqsForSchema =
    customFaqs.length > 0
      ? customFaqs
      : buildCollegeSpecificFaqs({
          collegeName,
          city,
          state,
          tuitionFees: descObj.totalFees || college?.tuition_fees,
          highestPackage: descObj.highestPackage || descObj.highest_package,
          averagePackage: descObj.averagePackage || descObj.average_package,
          ownership: college?.ownership,
        });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollegeOrUniversity",
        "@id": `${canonicalUrl}#college`,
        name: collegeName,
        url: canonicalUrl,
        image: imageUrl,
        description: stripSimpleMarkup(summaryDescription),
        address: {
          "@type": "PostalAddress",
          addressLocality: city,
          addressRegion: state,
          addressCountry: "IN",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: String(ratingValue),
          bestRating: "5",
          worstRating: "1",
          ratingCount,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Colleges",
            item: `${SITE_URL}/colleges`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: collegeName,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: faqsForSchema.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
