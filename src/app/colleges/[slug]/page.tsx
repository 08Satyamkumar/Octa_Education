import CollegeDetailClient from "@/components/college-detail/CollegeDetailClient";
import {
  fetchCollegeRecordBySlug,
  normalizeCollegeSlug,
} from "@/lib/seo/college-loader";

export const dynamic = "force-dynamic";

export default async function CollegeDetailRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cleanSlug = normalizeCollegeSlug(slug);
  const initialDbCollege = await fetchCollegeRecordBySlug(cleanSlug);

  return (
    <CollegeDetailClient
      key={cleanSlug}
      initialDbCollege={initialDbCollege}
      initialSlug={cleanSlug}
    />
  );
}
