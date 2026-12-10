import { notFound } from "next/navigation";
import AreaCollegesView from "@/components/seo/AreaCollegesView";
import { normalizeCollegeSlug } from "@/lib/seo/college-loader";
import { resolveAreaPageData } from "@/lib/seo/area-pages";

export const dynamic = "force-dynamic";

export default async function AreaLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cleanSlug = normalizeCollegeSlug(slug);
  const area = await resolveAreaPageData(cleanSlug);

  if (!area) {
    notFound();
  }

  return <AreaCollegesView area={area} />;
}
