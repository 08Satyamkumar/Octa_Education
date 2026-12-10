import type { Metadata } from "next";
import { normalizeCollegeSlug } from "@/lib/seo/college-loader";
import { resolveAreaPageData } from "@/lib/seo/area-pages";
import { buildAreaJsonLd, buildAreaMetadata } from "@/lib/seo/area-schema";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = normalizeCollegeSlug(slug);
  const area = await resolveAreaPageData(cleanSlug);

  return buildAreaMetadata(area, cleanSlug);
}

export default async function AreaLocationLayout({ children, params }: Props) {
  const { slug } = await params;
  const cleanSlug = normalizeCollegeSlug(slug);
  const area = await resolveAreaPageData(cleanSlug);

  return (
    <>
      {area && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildAreaJsonLd(area)),
          }}
        />
      )}
      {children}
    </>
  );
}
