import type { Metadata } from "next";
import {
  fetchCollegeRecordBySlug,
  normalizeCollegeSlug,
} from "@/lib/seo/college-loader";
import { buildCollegeMetadata } from "@/lib/seo/college-metadata";
import { buildCollegeJsonLd } from "@/lib/seo/college-schema";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = normalizeCollegeSlug(slug);
  const college = await fetchCollegeRecordBySlug(cleanSlug);

  return buildCollegeMetadata(cleanSlug, college);
}

export default async function CollegeLayout({ children, params }: Props) {
  const { slug } = await params;
  const cleanSlug = normalizeCollegeSlug(slug);
  const college = await fetchCollegeRecordBySlug(cleanSlug);
  const jsonLd = buildCollegeJsonLd(cleanSlug, college);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
