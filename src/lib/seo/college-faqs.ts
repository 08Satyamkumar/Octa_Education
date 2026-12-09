export const ADMISSION_YEAR = "2027";

export interface CollegeFaqEntry {
  question: string;
  answer: string;
}

/**
 * Generates clean, college-specific fallback FAQs when a college does not yet have custom FAQs saved.
 * Client-safe and shared between SSR JSON-LD schema generation and the client UI.
 */
export function buildCollegeSpecificFaqs(params: {
  collegeName: string;
  city: string;
  state: string;
  tuitionFees?: string;
  highestPackage?: string;
  averagePackage?: string;
  ownership?: string;
}): CollegeFaqEntry[] {
  const {
    collegeName,
    city,
    state,
    tuitionFees,
    highestPackage,
    averagePackage,
    ownership,
  } = params;

  const locationLabel = [city, state].filter(Boolean).join(", ") || "India";
  const feeText =
    tuitionFees && tuitionFees !== "N/A" && tuitionFees !== "Contact College"
      ? `The reported fee structure for flagship programs at ${collegeName} is ${tuitionFees}. Final fees depend on the chosen specialization and academic session ${ADMISSION_YEAR}.`
      : `Fee structures at ${collegeName} vary by course and specialization. Check the Courses & Fees section above or apply through Octa Education for the latest ${ADMISSION_YEAR} fee breakdown.`;

  const placementText =
    highestPackage || averagePackage
      ? `${collegeName} offers strong campus placement support${highestPackage ? ` with highest reported packages reaching ${highestPackage}` : ""}${averagePackage ? ` and average packages around ${averagePackage}` : ""}.`
      : `${collegeName} conducts structured placement drives with corporate recruiters across management, technology, and industry roles.`;

  const ownershipText = ownership
    ? `${collegeName} is a ${ownership} institution located in ${locationLabel}.`
    : `${collegeName} is located in ${locationLabel}.`;

  return [
    {
      question: `How can students apply for ${collegeName} Admission ${ADMISSION_YEAR}?`,
      answer: `Students can apply for ${collegeName} (${locationLabel}) Admission ${ADMISSION_YEAR} based on valid national or institute-level entrance scores, academic eligibility, and counselling/interview rounds. You can also get free admission guidance via Octa Education.`,
    },
    {
      question: `What is the fee structure of ${collegeName}?`,
      answer: feeText,
    },
    {
      question: `How are placements at ${collegeName}?`,
      answer: placementText,
    },
    {
      question: `Where is ${collegeName} located and what type of institute is it?`,
      answer: `${ownershipText} Complete details covering courses, cutoff trends, rankings, campus facilities, and student reviews are available on this page.`,
    },
  ];
}
