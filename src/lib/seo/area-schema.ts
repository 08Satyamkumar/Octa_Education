import type { Metadata } from "next";
import { SITE_URL } from "./college-loader";
import type { ResolvedAreaPageData } from "./area-pages";

/**
 * Builds SEO metadata (title, description, canonical, OpenGraph, Twitter, keywords)
 * for an Area / Location landing page.
 */
export function buildAreaMetadata(area: ResolvedAreaPageData | null, slug: string): Metadata {
  const canonicalUrl = `${SITE_URL}/colleges/location/${slug}`;

  if (!area) {
    return {
      title: `Colleges by Location | Octa Education`,
      description: `Explore verified top colleges across India by city and education hub on Octa Education.`,
      alternates: { canonical: canonicalUrl },
    };
  }

  const ogImage =
    area.colleges[0]?.imageUrl || `${SITE_URL}/images/iitdelhi_real.jpg`;

  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDescription,
      url: canonicalUrl,
      siteName: "Octa Education",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: area.h1,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: area.metaTitle,
      description: area.metaDescription,
      images: [ogImage],
    },
    keywords: [
      ...area.keywords,
      "octa education",
      "bihar student credit card approved colleges",
    ],
  };
}

/**
 * Builds Google Rich Result JSON-LD (`ItemList`, `BreadcrumbList`, and `FAQPage`)
 * for Area / Location landing pages.
 */
export function buildAreaJsonLd(area: ResolvedAreaPageData) {
  const canonicalUrl = `${SITE_URL}/colleges/location/${area.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#colleges`,
        name: area.h1,
        description: area.metaDescription,
        numberOfItems: area.colleges.length,
        itemListElement: area.colleges.map((col, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: col.name,
          url: `${SITE_URL}/colleges/${col.slug}`,
        })),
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
            name: area.shortLabel,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: area.faqs.map((faq) => ({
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
