import { cache } from "react";
import { supabaseAdmin } from "@/lib/supabase";
import {
  ADMISSION_YEAR,
  type CollegeFaqEntry,
  parseCollegeDescription,
  toAbsoluteSiteUrl,
} from "./college-loader";

export interface AreaCollegeSummary {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  location: string;
  ownership: string;
  rating: number;
  nirfRank?: string;
  tuitionFees: string;
  highestPackage: string;
  averagePackage: string;
  coursesSummary: string;
  streamLabel: string;
  accreditation: string;
  examsAccepted: string[];
  imageUrl: string;
  logoUrl?: string;
  shortDescription: string;
}

export interface AreaGuideSection {
  heading: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export interface AreaPageConfig {
  slug: string;
  shortLabel: string;
  h1: string;
  metaTitlePrefix: string;
  metaDescription: string;
  streamFocus?: "MBA / PGDM" | "B.Tech / Engineering";
  parentCitySlug?: string;
  keywords: string[];
  matcher: (row: NormalizedAreaRow) => boolean;
  guide: AreaGuideSection;
  faqs: (count: number) => CollegeFaqEntry[];
}

export interface ResolvedAreaPageData {
  slug: string;
  shortLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  streamFocus?: string;
  keywords: string[];
  colleges: AreaCollegeSummary[];
  guide: AreaGuideSection;
  faqs: CollegeFaqEntry[];
  relatedLocations: { slug: string; label: string; count?: number }[];
}

interface NormalizedAreaRow {
  raw: any;
  parsed: Record<string, any>;
  slug: string;
  name: string;
  city: string;
  cityLower: string;
  state: string;
  stateLower: string;
  location: string;
  locationLower: string;
  coursesLower: string;
  descLower: string;
}

export function slugifyAreaName(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isManagementMatch(r: NormalizedAreaRow): boolean {
  const hay = `${r.name.toLowerCase()} ${r.coursesLower} ${r.descLower} ${String(
    r.parsed.stream || ""
  ).toLowerCase()}`;
  return (
    hay.includes("mba") ||
    hay.includes("pgdm") ||
    hay.includes("management") ||
    hay.includes("business school") ||
    hay.includes("bba")
  );
}

function isEngineeringMatch(r: NormalizedAreaRow): boolean {
  const hay = `${r.name.toLowerCase()} ${r.coursesLower} ${r.descLower} ${String(
    r.parsed.stream || ""
  ).toLowerCase()}`;
  return (
    hay.includes("b.tech") ||
    hay.includes("btech") ||
    hay.includes("engineering") ||
    hay.includes("technology") ||
    hay.includes("iit") ||
    hay.includes("m.tech")
  );
}

function isDelhiNcrCity(r: NormalizedAreaRow): boolean {
  return (
    r.cityLower === "greater noida" ||
    r.cityLower === "noida" ||
    r.cityLower === "new delhi" ||
    r.cityLower === "delhi" ||
    r.cityLower === "ghaziabad" ||
    r.cityLower === "gurugram" ||
    r.cityLower === "gurgaon" ||
    r.cityLower === "faridabad" ||
    r.stateLower === "delhi"
  );
}

function isGreaterNoidaCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "greater noida" || r.locationLower.includes("greater noida");
}

function isNoidaOnlyCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "noida";
}

function isNewDelhiCity(r: NormalizedAreaRow): boolean {
  return (
    r.cityLower === "new delhi" ||
    r.cityLower === "delhi" ||
    r.stateLower === "delhi"
  );
}

function isGhaziabadCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "ghaziabad";
}

function isPuneCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "pune";
}

function isDehradunCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "dehradun";
}

function isBangaloreCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "bangalore" || r.cityLower === "bengaluru";
}

function isMumbaiCity(r: NormalizedAreaRow): boolean {
  return r.cityLower === "mumbai" || r.cityLower === "navi mumbai";
}

function buildGenericCityGuide(label: string, streamLabel?: string): AreaGuideSection {
  const coursePhrase = streamLabel ? `${streamLabel} ` : "";
  return {
    heading: `Why Study ${coursePhrase}in ${label} (${ADMISSION_YEAR})?`,
    paragraphs: [
      `${label} is one of the sought-after higher education destinations in India, offering AICTE/UGC-approved institutions with modern campus infrastructure, corporate exposure, and active placement cells.`,
      `On Octa Education, you can compare verified ${ADMISSION_YEAR} tuition fees, highest and average placement packages, entrance exams accepted, and student reviews for ${coursePhrase}colleges in ${label}, and apply directly with free admission counselling including Bihar Student Credit Card guidance.`,
    ],
    highlights: [
      { label: "Admission Cycle", value: ADMISSION_YEAR },
      { label: "Counselling Support", value: "100% Free via Octa Education" },
      { label: "Loan / Credit Card", value: "Bihar Student Credit Card & Bank Loans" },
      { label: "Verified Insights", value: "Fees, Placements & Cutoffs" },
    ],
  };
}

function buildGenericFaqs(label: string, count: number, streamLabel?: string): CollegeFaqEntry[] {
  const coursePhrase = streamLabel ? `${streamLabel} ` : "";
  return [
    {
      question: `How many top ${coursePhrase}colleges in ${label} are listed on Octa Education?`,
      answer: `Currently ${count} verified ${coursePhrase}colleges in ${label} are listed on Octa Education with complete ${ADMISSION_YEAR} details on fee structures, placement packages, rankings, and admission eligibility.`,
    },
    {
      question: `How can I apply to ${coursePhrase}colleges in ${label} for ${ADMISSION_YEAR}?`,
      answer: `Click "Apply Now" on any college listed on this page or open the college detail page to check cutoff requirements, entrance exams accepted, and get free admission guidance from Octa Education counselors.`,
    },
    {
      question: `Are Bihar Student Credit Card approved colleges available in ${label}?`,
      answer: `Yes, several UGC/AICTE-approved universities and institutes in and around ${label} support education loans and the Bihar Student Credit Card scheme for eligible students. Check individual college details or contact our team for an approved list.`,
    },
  ];
}

export const CURATED_AREA_PAGES: AreaPageConfig[] = [
  {
    slug: "greater-noida",
    shortLabel: "Greater Noida",
    h1: `Top Colleges in Greater Noida ${ADMISSION_YEAR}: Fees, Admission & Placements`,
    metaTitlePrefix: `Top Colleges in Greater Noida ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Explore verified top colleges in Greater Noida for ${ADMISSION_YEAR} admission. Compare Knowledge Park MBA, PGDM, B.Tech & Law fees, highest/average placements, and rankings on Octa Education.`,
    keywords: [
      "colleges in greater noida",
      "top colleges in greater noida",
      `greater noida colleges admission ${ADMISSION_YEAR}`,
      "knowledge park greater noida colleges",
      "best engineering and mba colleges in greater noida",
    ],
    matcher: isGreaterNoidaCity,
    guide: {
      heading: `Greater Noida Education Hub Guide (Knowledge Park & Techzone) - ${ADMISSION_YEAR}`,
      paragraphs: [
        `Greater Noida — especially Knowledge Park I, II, III and Techzone II near Pari Chowk — is one of North India's biggest planned college hubs. Connected smoothly via the Aqua Line Metro and Noida-Greater Noida Expressway, it hosts leading MBA/PGDM business schools and NAAC/AICTE-approved engineering & law institutes.`,
        `Compared to central Delhi, Greater Noida offers spacious green campuses, accessible hostel/PG accommodation around Alpha-I, Alpha-II, and Knowledge Park, and strong NCR corporate placement drives across IT, Consulting, BFSI, and Core Engineering.`,
      ],
      highlights: [
        { label: "Major Campus Zones", value: "Knowledge Park I-III, Techzone II, Pari Chowk" },
        { label: "Metro Access", value: "Noida Metro Aqua Line (Knowledge Park II / Pari Chowk)" },
        { label: "Popular Streams", value: "PGDM / MBA, B.Tech, BBA, BCA, Law" },
        { label: "Octa Education Office", value: "Alpha-I Commercial Belt, Greater Noida" },
      ],
    },
    faqs: (count) => [
      {
        question: `Which are the best colleges in Greater Noida for ${ADMISSION_YEAR} admission?`,
        answer: `Greater Noida has ${count} verified colleges listed on Octa Education across Knowledge Park and Techzone, including premier PGDM/MBA institutes and multidisciplinary engineering & management universities. Compare fees and average packages in the table above.`,
      },
      {
        question: `Which metro station is nearest to Knowledge Park Greater Noida colleges?`,
        answer: `Knowledge Park II and Pari Chowk metro stations on the Noida Metro Aqua Line serve almost all major colleges located in Knowledge Park I, II, III and Alpha Commercial Belt.`,
      },
      {
        question: `Do Greater Noida colleges accept Bihar Student Credit Card (BSCC)?`,
        answer: `Yes, multiple UGC/AICTE/NAAC-accredited colleges in Greater Noida accept education loans under the Bihar Student Credit Card scheme. Contact Octa Education Counselors (Alpha-I, Greater Noida) for verified BSCC-eligible college mapping.`,
      },
    ],
  },
  {
    slug: "delhi-ncr",
    shortLabel: "Delhi NCR",
    h1: `Top Colleges in Delhi NCR ${ADMISSION_YEAR}: Fees, Ranking & Placements`,
    metaTitlePrefix: `Top Colleges in Delhi NCR ${ADMISSION_YEAR} - Admission, Fees, Placements`,
    metaDescription: `Compare top colleges across Delhi NCR (New Delhi, Greater Noida, Noida & Ghaziabad) for ${ADMISSION_YEAR}. Verified tuition fees, highest & average CTC, NIRF rankings & free counselling.`,
    keywords: [
      "colleges in delhi ncr",
      "top colleges in delhi ncr",
      `best colleges in delhi ncr ${ADMISSION_YEAR}`,
      "mba btech colleges delhi ncr",
    ],
    matcher: isDelhiNcrCity,
    guide: {
      heading: `Delhi NCR Higher Education Overview (${ADMISSION_YEAR})`,
      paragraphs: [
        `Delhi NCR — spanning New Delhi, Greater Noida, Noida, Ghaziabad, and Gurugram — gives students unmatched access to corporate headquarters, Fortune 500 recruiters, startup ecosystems, and national research institutions.`,
        `Whether you want premier public institutes in South Delhi/Dwarka or industry-integrated management and engineering campuses in Noida and Greater Noida, compare fees, ROI, and placement tracks side-by-side below.`,
      ],
      highlights: [
        { label: "Covered Hubs", value: "New Delhi, Greater Noida, Noida, Ghaziabad" },
        { label: "Exams Accepted", value: "CAT, XAT, CMAT, MAT, JEE Main, CUET" },
        { label: "Recruiter Sectors", value: "Consulting, BFSI, IT, FMCG, Core Tech" },
        { label: "ROI Advantage", value: "Direct NCR Corporate Placement Drives" },
      ],
    },
    faqs: (count) => buildGenericFaqs("Delhi NCR", count),
  },
  {
    slug: "knowledge-park-greater-noida",
    shortLabel: "Knowledge Park, Greater Noida",
    h1: `Top Colleges in Knowledge Park, Greater Noida ${ADMISSION_YEAR}`,
    metaTitlePrefix: `Colleges in Knowledge Park Greater Noida ${ADMISSION_YEAR} - Fees & Placements`,
    metaDescription: `List of top colleges in Knowledge Park I, II & III, Greater Noida for ${ADMISSION_YEAR}. Compare fees, PGDM/MBA & B.Tech placements, and admission process on Octa Education.`,
    parentCitySlug: "greater-noida",
    keywords: [
      "colleges in knowledge park greater noida",
      "knowledge park 2 greater noida colleges",
      "knowledge park 3 greater noida colleges",
      "mba colleges in knowledge park greater noida",
    ],
    matcher: (r) =>
      isGreaterNoidaCity(r) && r.locationLower.includes("knowledge park"),
    guide: buildGenericCityGuide("Knowledge Park, Greater Noida"),
    faqs: (count) => buildGenericFaqs("Knowledge Park, Greater Noida", count),
  },
  {
    slug: "new-delhi",
    shortLabel: "New Delhi",
    h1: `Top Colleges in New Delhi ${ADMISSION_YEAR}: Fees, Cutoff & Placements`,
    metaTitlePrefix: `Top Colleges in New Delhi ${ADMISSION_YEAR} - Admission, Fees, Placements`,
    metaDescription: `Explore top colleges in New Delhi (Dwarka, South Delhi & Central Delhi) for ${ADMISSION_YEAR}. Compare verified tuition fees, placement records, NIRF rankings & courses.`,
    keywords: [
      "colleges in new delhi",
      "top colleges in delhi",
      "dwarka delhi colleges",
      `delhi admission ${ADMISSION_YEAR}`,
    ],
    matcher: isNewDelhiCity,
    guide: buildGenericCityGuide("New Delhi"),
    faqs: (count) => buildGenericFaqs("New Delhi", count),
  },
  {
    slug: "dwarka-delhi",
    shortLabel: "Dwarka, New Delhi",
    h1: `Top Colleges in Dwarka, New Delhi ${ADMISSION_YEAR}`,
    metaTitlePrefix: `Colleges in Dwarka New Delhi ${ADMISSION_YEAR} - Fees & Placements`,
    metaDescription: `Explore verified colleges in Dwarka Institutional Area, New Delhi for ${ADMISSION_YEAR}. Compare fees, highest/average placements, and admission cutoffs on Octa Education.`,
    parentCitySlug: "new-delhi",
    keywords: [
      "colleges in dwarka delhi",
      "dwarka sector 9 colleges",
      "mba pgdm colleges in dwarka new delhi",
    ],
    matcher: (r) => isNewDelhiCity(r) && r.locationLower.includes("dwarka"),
    guide: buildGenericCityGuide("Dwarka, New Delhi"),
    faqs: (count) => buildGenericFaqs("Dwarka, New Delhi", count),
  },
  {
    slug: "noida",
    shortLabel: "Noida",
    h1: `Top Colleges in Noida ${ADMISSION_YEAR}: Fees, Courses & Placements`,
    metaTitlePrefix: `Top Colleges in Noida ${ADMISSION_YEAR} - Fees, Admission, Placements`,
    metaDescription: `Compare top colleges and universities in Noida (Sector 125, Sector 62 & Expressways) for ${ADMISSION_YEAR}. Verified fees, average packages, and admission help on Octa Education.`,
    keywords: [
      "colleges in noida",
      "top colleges in noida",
      "noida sector 125 colleges",
      `noida admission ${ADMISSION_YEAR}`,
    ],
    matcher: isNoidaOnlyCity,
    guide: buildGenericCityGuide("Noida"),
    faqs: (count) => buildGenericFaqs("Noida", count),
  },
  {
    slug: "ghaziabad",
    shortLabel: "Ghaziabad",
    h1: `Top Colleges in Ghaziabad ${ADMISSION_YEAR}: Fees, Courses & Placements`,
    metaTitlePrefix: `Top Colleges in Ghaziabad ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Explore top management, PGDM & engineering colleges in Ghaziabad for ${ADMISSION_YEAR}. Compare fees, highest/average CTC & cutoffs on Octa Education.`,
    keywords: [
      "colleges in ghaziabad",
      "top colleges in ghaziabad",
      "mba pgdm colleges in ghaziabad",
    ],
    matcher: isGhaziabadCity,
    guide: buildGenericCityGuide("Ghaziabad"),
    faqs: (count) => buildGenericFaqs("Ghaziabad", count),
  },
  {
    slug: "pune",
    shortLabel: "Pune",
    h1: `Top Colleges in Pune ${ADMISSION_YEAR}: Fees, Placements & Admission`,
    metaTitlePrefix: `Top Colleges in Pune ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Discover top colleges in Pune for ${ADMISSION_YEAR}. Compare verified MBA/PGDM & degree fees, highest & average placements, NIRF rank & admission criteria.`,
    keywords: [
      "colleges in pune",
      "top colleges in pune",
      "mba pgdm colleges in pune",
    ],
    matcher: isPuneCity,
    guide: buildGenericCityGuide("Pune"),
    faqs: (count) => buildGenericFaqs("Pune", count),
  },
  {
    slug: "dehradun",
    shortLabel: "Dehradun",
    h1: `Top Colleges in Dehradun ${ADMISSION_YEAR}: Fees, Courses & Placements`,
    metaTitlePrefix: `Top Colleges in Dehradun ${ADMISSION_YEAR} - Fees, Admission, Placements`,
    metaDescription: `Explore top colleges and universities in Dehradun, Uttarakhand for ${ADMISSION_YEAR}. Compare fees, placement stats & courses on Octa Education.`,
    keywords: [
      "colleges in dehradun",
      "top colleges in dehradun",
      "universities in dehradun",
    ],
    matcher: isDehradunCity,
    guide: buildGenericCityGuide("Dehradun"),
    faqs: (count) => buildGenericFaqs("Dehradun", count),
  },
  {
    slug: "bangalore",
    shortLabel: "Bangalore",
    h1: `Top Colleges in Bangalore ${ADMISSION_YEAR}: Fees, Placements & Ranking`,
    metaTitlePrefix: `Top Colleges in Bangalore ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Compare top colleges in Bangalore for ${ADMISSION_YEAR} admission. Check fees, average placement packages, accepted exams & rankings on Octa Education.`,
    keywords: [
      "colleges in bangalore",
      "top colleges in bangalore",
      "mba pgdm colleges in bangalore",
    ],
    matcher: isBangaloreCity,
    guide: buildGenericCityGuide("Bangalore"),
    faqs: (count) => buildGenericFaqs("Bangalore", count),
  },
  {
    slug: "mumbai",
    shortLabel: "Mumbai",
    h1: `Top Colleges in Mumbai ${ADMISSION_YEAR}: Fees, Placements & Ranking`,
    metaTitlePrefix: `Top Colleges in Mumbai ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Explore verified colleges in Mumbai for ${ADMISSION_YEAR}. Compare fees, highest/average placements & admission eligibility on Octa Education.`,
    keywords: ["colleges in mumbai", "top colleges in mumbai"],
    matcher: isMumbaiCity,
    guide: buildGenericCityGuide("Mumbai"),
    faqs: (count) => buildGenericFaqs("Mumbai", count),
  },
  // Stream + Area High-Intent SEO Combo Pages
  {
    slug: "mba-pgdm-greater-noida",
    shortLabel: "MBA / PGDM in Greater Noida",
    h1: `Top MBA & PGDM Colleges in Greater Noida ${ADMISSION_YEAR}: Fees, Cutoff & Placements`,
    metaTitlePrefix: `Best MBA & PGDM Colleges in Greater Noida ${ADMISSION_YEAR} - Fees & Placements`,
    metaDescription: `Compare top AICTE-approved MBA & PGDM colleges in Greater Noida (Knowledge Park) for ${ADMISSION_YEAR}. Check verified tuition fees, highest/average package, CAT/MAT/CMAT cutoffs & apply.`,
    streamFocus: "MBA / PGDM",
    parentCitySlug: "greater-noida",
    keywords: [
      "mba colleges in greater noida",
      "pgdm colleges in greater noida",
      `best mba college in greater noida ${ADMISSION_YEAR}`,
      "knowledge park mba pgdm fees",
    ],
    matcher: (r) => isGreaterNoidaCity(r) && isManagementMatch(r),
    guide: buildGenericCityGuide("Greater Noida", "MBA / PGDM"),
    faqs: (count) => buildGenericFaqs("Greater Noida", count, "MBA / PGDM"),
  },
  {
    slug: "btech-greater-noida",
    shortLabel: "B.Tech in Greater Noida",
    h1: `Top B.Tech Engineering Colleges in Greater Noida ${ADMISSION_YEAR}: Fees & Placements`,
    metaTitlePrefix: `Best B.Tech Colleges in Greater Noida ${ADMISSION_YEAR} - Fees & Cutoff`,
    metaDescription: `Explore top B.Tech and engineering colleges in Greater Noida for ${ADMISSION_YEAR} admission. Compare JEE Main cutoffs, B.Tech fee structure & placement records on Octa Education.`,
    streamFocus: "B.Tech / Engineering",
    parentCitySlug: "greater-noida",
    keywords: [
      "btech colleges in greater noida",
      "engineering colleges in greater noida",
      `best btech college in greater noida ${ADMISSION_YEAR}`,
    ],
    matcher: (r) => isGreaterNoidaCity(r) && isEngineeringMatch(r),
    guide: buildGenericCityGuide("Greater Noida", "B.Tech / Engineering"),
    faqs: (count) => buildGenericFaqs("Greater Noida", count, "B.Tech / Engineering"),
  },
  {
    slug: "mba-pgdm-delhi-ncr",
    shortLabel: "MBA / PGDM in Delhi NCR",
    h1: `Top MBA & PGDM Colleges in Delhi NCR ${ADMISSION_YEAR}: Fees, Cutoff & ROI`,
    metaTitlePrefix: `Top MBA & PGDM Colleges in Delhi NCR ${ADMISSION_YEAR} - Fees & Placements`,
    metaDescription: `Compare top MBA and PGDM B-Schools across Delhi NCR (New Delhi, Greater Noida, Noida & Ghaziabad) for ${ADMISSION_YEAR}. Verified fees, average CTC, and CAT/XAT/CMAT cutoffs.`,
    streamFocus: "MBA / PGDM",
    parentCitySlug: "delhi-ncr",
    keywords: [
      "mba colleges in delhi ncr",
      "pgdm colleges in delhi ncr",
      `best b schools in delhi ncr ${ADMISSION_YEAR}`,
    ],
    matcher: (r) => isDelhiNcrCity(r) && isManagementMatch(r),
    guide: buildGenericCityGuide("Delhi NCR", "MBA / PGDM"),
    faqs: (count) => buildGenericFaqs("Delhi NCR", count, "MBA / PGDM"),
  },
  {
    slug: "btech-delhi-ncr",
    shortLabel: "B.Tech in Delhi NCR",
    h1: `Top B.Tech Engineering Colleges in Delhi NCR ${ADMISSION_YEAR}`,
    metaTitlePrefix: `Top B.Tech Colleges in Delhi NCR ${ADMISSION_YEAR} - Fees & Placements`,
    metaDescription: `Explore top B.Tech engineering colleges across Delhi NCR (New Delhi, Greater Noida, Noida & Ghaziabad) for ${ADMISSION_YEAR}. Compare fees, JEE cutoffs & placements.`,
    streamFocus: "B.Tech / Engineering",
    parentCitySlug: "delhi-ncr",
    keywords: [
      "btech colleges in delhi ncr",
      "engineering colleges in delhi ncr",
    ],
    matcher: (r) => isDelhiNcrCity(r) && isEngineeringMatch(r),
    guide: buildGenericCityGuide("Delhi NCR", "B.Tech / Engineering"),
    faqs: (count) => buildGenericFaqs("Delhi NCR", count, "B.Tech / Engineering"),
  },
  {
    slug: "mba-pgdm-pune",
    shortLabel: "MBA / PGDM in Pune",
    h1: `Top MBA & PGDM Colleges in Pune ${ADMISSION_YEAR}: Fees & Placements`,
    metaTitlePrefix: `Best MBA & PGDM Colleges in Pune ${ADMISSION_YEAR} - Fees & Placements`,
    metaDescription: `Compare top MBA & PGDM colleges in Pune for ${ADMISSION_YEAR} admission. Verified fee structures, average CTC, and entrance exams on Octa Education.`,
    streamFocus: "MBA / PGDM",
    parentCitySlug: "pune",
    keywords: [
      "mba colleges in pune",
      "pgdm colleges in pune",
      `top b schools in pune ${ADMISSION_YEAR}`,
    ],
    matcher: (r) => isPuneCity(r) && isManagementMatch(r),
    guide: buildGenericCityGuide("Pune", "MBA / PGDM"),
    faqs: (count) => buildGenericFaqs("Pune", count, "MBA / PGDM"),
  },
  // States (Handles database state spelling variants smoothly)
  {
    slug: "uttar-pradesh",
    shortLabel: "Uttar Pradesh",
    h1: `Top Colleges in Uttar Pradesh ${ADMISSION_YEAR}: Fees, Admission & Placements`,
    metaTitlePrefix: `Top Colleges in Uttar Pradesh ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Explore top colleges in Uttar Pradesh (Greater Noida, Noida, Ghaziabad & Mathura) for ${ADMISSION_YEAR}. Compare tuition fees, placements & admission guidelines.`,
    keywords: ["colleges in uttar pradesh", "top colleges in up"],
    matcher: (r) => r.stateLower === "uttar pradesh",
    guide: buildGenericCityGuide("Uttar Pradesh"),
    faqs: (count) => buildGenericFaqs("Uttar Pradesh", count),
  },
  {
    slug: "uttarakhand",
    shortLabel: "Uttarakhand",
    h1: `Top Colleges in Uttarakhand ${ADMISSION_YEAR}: Fees, Courses & Placements`,
    metaTitlePrefix: `Top Colleges in Uttarakhand ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Explore top colleges and institutes in Uttarakhand (Dehradun, Roorkee & nearby hubs) for ${ADMISSION_YEAR}. Verified fee structures and placements.`,
    keywords: ["colleges in uttarakhand", "colleges in dehradun and roorkee"],
    matcher: (r) => r.stateLower === "uttarakhand" || r.stateLower === "uttrakhand",
    guide: buildGenericCityGuide("Uttarakhand"),
    faqs: (count) => buildGenericFaqs("Uttarakhand", count),
  },
  {
    slug: "maharashtra",
    shortLabel: "Maharashtra",
    h1: `Top Colleges in Maharashtra ${ADMISSION_YEAR}: Fees, Courses & Placements`,
    metaTitlePrefix: `Top Colleges in Maharashtra ${ADMISSION_YEAR} - Fees, Ranking, Placements`,
    metaDescription: `Compare top colleges in Maharashtra (Pune, Mumbai & Navi Mumbai) for ${ADMISSION_YEAR} admission on Octa Education.`,
    keywords: ["colleges in maharashtra", "top colleges in pune mumbai"],
    matcher: (r) => r.stateLower === "maharashtra",
    guide: buildGenericCityGuide("Maharashtra"),
    faqs: (count) => buildGenericFaqs("Maharashtra", count),
  },
];

function mapRawToSummary(row: NormalizedAreaRow): AreaCollegeSummary {
  const { raw: c, parsed } = row;
  const examsArr: string[] = c.exams_accepted
    ? String(c.exams_accepted)
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean)
    : Array.isArray(parsed.exams)
    ? parsed.exams
    : [];

  const rawCourses =
    Array.isArray(parsed.courses) && parsed.courses.length > 0
      ? parsed.courses
          .map((item: any) => (typeof item === "string" ? item : item?.name || ""))
          .filter(Boolean)
          .slice(0, 3)
          .join(", ")
      : c.courses_count || "UG & PG Programs";

  const rawDescription =
    typeof parsed.description === "string"
      ? parsed.description
      : typeof c.description === "string" && !c.description.trim().startsWith("{")
      ? c.description
      : `${row.name} in ${row.city || "India"} offering verified academic programs, industry placements, and campus facilities.`;

  const nirf =
    parsed.nirfRank ||
    (c.nirf_rank && c.nirf_rank !== "N/A" ? `NIRF #${c.nirf_rank}` : undefined);

  return {
    id: String(c.id || row.slug),
    slug: row.slug,
    name: parsed.fullName || parsed.name || row.name,
    city: row.city || "Delhi NCR",
    state: row.state || "India",
    location: row.location || row.city || "India",
    ownership: c.ownership || parsed.type || "Private",
    rating: parseFloat(parsed.rating || c.rating) || 4.4,
    nirfRank: nirf,
    tuitionFees:
      parsed.totalFees ||
      (c.tuition_fees && c.tuition_fees !== "N/A" ? c.tuition_fees : "Contact College"),
    highestPackage:
      parsed.highestPackage || parsed.highest_package || "Check Placement",
    averagePackage:
      parsed.averagePackage || parsed.average_package || "Check Placement",
    coursesSummary: rawCourses,
    streamLabel:
      (Array.isArray(parsed.streams) && parsed.streams[0]) ||
      parsed.stream ||
      (isManagementMatch(row)
        ? "Management"
        : isEngineeringMatch(row)
        ? "Engineering"
        : "Higher Education"),
    accreditation: parsed.accreditation || "UGC / AICTE Approved",
    examsAccepted: examsArr.slice(0, 4),
    imageUrl: toAbsoluteSiteUrl(
      (Array.isArray(parsed.coverImages) && parsed.coverImages[0]) ||
        c.image_url ||
        parsed.image
    ),
    logoUrl: parsed.logo || c.logo_url || undefined,
    shortDescription: rawDescription,
  };
}

/**
 * Request-cached fetch of all public colleges from Supabase for area grouping.
 */
const fetchAllPublicCollegesNormalized = cache(
  async (): Promise<NormalizedAreaRow[]> => {
    try {
      const { data, error } = await supabaseAdmin
        .from("colleges")
        .select("*")
        .limit(1000);

      if (error || !data) {
        console.error("Area pages Supabase fetch error:", error);
        return [];
      }

      return data
        .filter(
          (c) =>
            typeof c.slug === "string" &&
            c.slug.trim().length > 0 &&
            !c.slug.trim().startsWith("__")
        )
        .map((c) => {
          const parsed = parseCollegeDescription(c.description);
          const city = String(parsed.city || c.city || "").trim();
          const stateRaw = String(parsed.state || c.state || "").trim();
          const state = stateRaw === "Uttrakhand" ? "Uttarakhand" : stateRaw;
          const location = String(parsed.location || c.location || city).trim();
          const name = String(c.name || parsed.name || c.slug).trim();

          return {
            raw: c,
            parsed,
            slug: String(c.slug).trim().toLowerCase(),
            name,
            city,
            cityLower: city.toLowerCase(),
            state,
            stateLower: stateRaw.toLowerCase(),
            location,
            locationLower: location.toLowerCase(),
            coursesLower: `${String(c.courses_count || "")} ${JSON.stringify(
              parsed.courses || ""
            )}`.toLowerCase(),
            descLower: String(parsed.description || c.description || "").toLowerCase(),
          };
        });
    } catch (err) {
      console.error("Area pages unexpected error:", err);
      return [];
    }
  }
);

function buildRelatedLocationsList(
  currentSlug: string,
  allRows: NormalizedAreaRow[]
): { slug: string; label: string; count?: number }[] {
  const results: { slug: string; label: string; count?: number }[] = [];
  for (const cfg of CURATED_AREA_PAGES) {
    if (cfg.slug === currentSlug) continue;
    const count = allRows.filter(cfg.matcher).length;
    if (count > 0) {
      results.push({ slug: cfg.slug, label: cfg.shortLabel, count });
    }
  }
  return results.slice(0, 12);
}

/**
 * Resolves either a curated SEO area/combo page OR any dynamic city/state present in Supabase.
 */
export const resolveAreaPageData = cache(
  async (rawSlug: string): Promise<ResolvedAreaPageData | null> => {
    const cleanSlug = decodeURIComponent(rawSlug || "").trim().toLowerCase();
    if (!cleanSlug) return null;

    const allRows = await fetchAllPublicCollegesNormalized();
    if (allRows.length === 0) return null;

    const curated = CURATED_AREA_PAGES.find((cfg) => cfg.slug === cleanSlug);
    if (curated) {
      const matched = allRows.filter(curated.matcher).map(mapRawToSummary);
      if (matched.length === 0) return null;

      return {
        slug: curated.slug,
        shortLabel: curated.shortLabel,
        h1: curated.h1,
        metaTitle: `${curated.metaTitlePrefix} | Octa Education`,
        metaDescription: curated.metaDescription,
        streamFocus: curated.streamFocus,
        keywords: curated.keywords,
        colleges: matched,
        guide: curated.guide,
        faqs: curated.faqs(matched.length),
        relatedLocations: buildRelatedLocationsList(curated.slug, allRows),
      };
    }

    // Dynamic fallback: automatically support ANY city or state added to Supabase!
    const matchingCityRows = allRows.filter(
      (r) => r.city && slugifyAreaName(r.city) === cleanSlug
    );
    const matchingStateRows =
      matchingCityRows.length > 0
        ? []
        : allRows.filter((r) => r.state && slugifyAreaName(r.state) === cleanSlug);

    const dynamicRows =
      matchingCityRows.length > 0 ? matchingCityRows : matchingStateRows;
    if (dynamicRows.length === 0) return null;

    const label =
      matchingCityRows.length > 0
        ? dynamicRows[0].city
        : dynamicRows[0].state;
    const mapped = dynamicRows.map(mapRawToSummary);

    return {
      slug: cleanSlug,
      shortLabel: label,
      h1: `Top Colleges in ${label} ${ADMISSION_YEAR}: Fees, Courses & Placements`,
      metaTitle: `Top Colleges in ${label} ${ADMISSION_YEAR} - Fees, Admission, Placements | Octa Education`,
      metaDescription: `Explore ${mapped.length} verified colleges in ${label} for ${ADMISSION_YEAR} admission. Compare fees, highest/average placements, courses, and rankings on Octa Education.`,
      keywords: [
        `colleges in ${label.toLowerCase()}`,
        `top colleges in ${label.toLowerCase()}`,
        `${label.toLowerCase()} admission ${ADMISSION_YEAR}`,
      ],
      colleges: mapped,
      guide: buildGenericCityGuide(label),
      faqs: buildGenericFaqs(label, mapped.length),
      relatedLocations: buildRelatedLocationsList(cleanSlug, allRows),
    };
  }
);

/**
 * Returns all active Area/City/Combo SEO slugs (each verified to have >=1 college in DB)
 * for sitemap.xml and internal navigation links.
 */
export async function fetchAllActiveAreaSlugs(): Promise<
  Array<{ slug: string; label: string }>
> {
  const allRows = await fetchAllPublicCollegesNormalized();
  if (allRows.length === 0) return [];

  const seen = new Set<string>();
  const active: Array<{ slug: string; label: string }> = [];

  for (const cfg of CURATED_AREA_PAGES) {
    if (allRows.some(cfg.matcher)) {
      seen.add(cfg.slug);
      active.push({ slug: cfg.slug, label: cfg.shortLabel });
    }
  }

  for (const row of allRows) {
    if (row.city) {
      const citySlug = slugifyAreaName(row.city);
      if (citySlug && !seen.has(citySlug)) {
        seen.add(citySlug);
        active.push({ slug: citySlug, label: row.city });
      }
    }
  }

  return active;
}
