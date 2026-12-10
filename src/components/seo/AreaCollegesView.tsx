"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Star,
  Award,
  GraduationCap,
  ChevronRight,
  ChevronDown,
  PhoneCall,
  TrendingUp,
  IndianRupee,
  Building2,
  CheckCircle2,
  Compass,
} from "lucide-react";
import type { ResolvedAreaPageData } from "@/lib/seo/area-pages";
import { ADMISSION_YEAR } from "@/lib/seo/college-faqs";

interface AreaCollegesViewProps {
  area: ResolvedAreaPageData;
}

export default function AreaCollegesView({ area }: AreaCollegesViewProps) {
  const triggerAdmissionModal = (stream: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("openAdmissionAlert", {
          detail: { stream: stream || "Management" },
        })
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 pb-16">
      {/* ── HERO & BREADCRUMB ── */}
      <section className="bg-gradient-to-br from-[#032b53] via-[#0a3c70] to-[#343c68] text-white pt-8 pb-10 px-4 sm:px-6 lg:px-10 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-blue-200 mb-4"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-blue-300" />
            <Link href="/colleges" className="hover:text-white transition-colors">
              Colleges
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-blue-300" />
            <span className="text-white font-semibold">{area.shortLabel}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold tracking-wide uppercase text-blue-100 mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#FFA877]" />
                <span>Verified {ADMISSION_YEAR} Admission Directory</span>
              </div>

              <h1 className="font-outfit font-black text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight text-white">
                {area.h1}
              </h1>

              <p className="mt-3 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-3xl">
                {area.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <Building2 className="w-3.5 h-3.5 text-[#FFA877]" />
                  {area.colleges.length} Verified{" "}
                  {area.colleges.length === 1 ? "College" : "Colleges"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  Bihar Student Credit Card Info
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <GraduationCap className="w-3.5 h-3.5 text-sky-300" />
                  Session {ADMISSION_YEAR} Updated
                </span>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => triggerAdmissionModal(area.streamFocus || "Management")}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0a509c] hover:bg-blue-50 font-bold text-sm shadow-lg transition-all cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Free Counselling
              </button>
              <Link
                href="/colleges"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-all"
              >
                All India Filters
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-8 space-y-10">
        {/* ── QUICK COMPARISON TABLE (HIGH SEO VALUE) ── */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
            <h2 className="font-outfit font-bold text-lg sm:text-xl text-[#032b53]">
              Quick Comparison: Colleges in {area.shortLabel} ({ADMISSION_YEAR})
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Showing {area.colleges.length}{" "}
              {area.colleges.length === 1 ? "Institute" : "Institutes"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#f1f5f9] text-[#032b53] text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold">College / Institute</th>
                  <th className="py-3 px-4 font-bold">Location</th>
                  <th className="py-3 px-4 font-bold">Tuition Fees</th>
                  <th className="py-3 px-4 font-bold">Highest Package</th>
                  <th className="py-3 px-4 font-bold">Average Package</th>
                  <th className="py-3 px-4 font-bold text-center">Rating</th>
                  <th className="py-3 px-4 font-bold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {area.colleges.map((col, idx) => (
                  <tr
                    key={col.id || col.slug}
                    className="hover:bg-blue-50/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-semibold text-slate-900 min-w-[220px]">
                      <Link
                        href={`/colleges/${col.slug}`}
                        className="text-[#0a509c] hover:underline font-bold"
                      >
                        {idx + 1}. {col.name}
                      </Link>
                      {col.nirfRank && (
                        <span className="ml-2 inline-block px-2 py-0.5 text-[10px] font-bold rounded bg-amber-50 text-amber-800 border border-amber-200">
                          {col.nirfRank}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {col.location || col.city}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap">
                      {col.tuitionFees}
                    </td>
                    <td className="py-3.5 px-4 text-emerald-700 font-semibold whitespace-nowrap">
                      {col.highestPackage}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                      {col.averagePackage}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold text-xs">
                        <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                        {col.rating.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Link
                        href={`/colleges/${col.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0a509c] hover:text-[#032b53]"
                      >
                        View <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── DETAILED COLLEGE CARDS ── */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-outfit font-bold text-xl sm:text-2xl text-[#032b53]">
              Best Colleges in {area.shortLabel} ({ADMISSION_YEAR})
            </h2>
            <Link
              href="/compare"
              className="text-xs sm:text-sm font-bold text-[#0a509c] hover:underline inline-flex items-center gap-1"
            >
              Compare Colleges Side-by-Side <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {area.colleges.map((col, idx) => (
              <article
                key={`card-${col.id || col.slug}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="p-5 sm:p-6 flex flex-col md:flex-row gap-5">
                  {/* Campus Thumbnail */}
                  <Link
                    href={`/colleges/${col.slug}`}
                    className="w-full md:w-56 h-44 md:h-auto shrink-0 rounded-xl overflow-hidden bg-slate-100 relative block group"
                  >
                    <img
                      src={col.imageUrl}
                      alt={col.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#032b53]/90 text-white text-[11px] font-bold">
                      #{idx + 1} in {area.shortLabel}
                    </span>
                  </Link>

                  {/* Content Body */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-500 mb-1">
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0a509c]">
                              {col.ownership}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                              {col.streamLabel}
                            </span>
                            {col.nirfRank && (
                              <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 inline-flex items-center gap-1">
                                <Award className="w-3 h-3" /> {col.nirfRank}
                              </span>
                            )}
                          </div>

                          <h3 className="font-outfit font-bold text-lg sm:text-xl text-[#032b53]">
                            <Link
                              href={`/colleges/${col.slug}`}
                              className="hover:text-[#0a509c] transition-colors"
                            >
                              {col.name}
                            </Link>
                          </h3>

                          <p className="mt-1 text-xs sm:text-sm text-slate-600 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#0a509c] shrink-0" />
                            <span>
                              {[col.location, col.city, col.state]
                                .filter(Boolean)
                                .join(", ")}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                          <span>{col.rating.toFixed(1)} / 5</span>
                        </div>
                      </div>

                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {col.shortDescription}
                      </p>

                      {/* Key Metrics Grid */}
                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
                        <div>
                          <span className="text-[11px] font-semibold text-slate-400 uppercase flex items-center gap-1">
                            <IndianRupee className="w-3 h-3" /> Total Fees
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                            {col.tuitionFees}
                          </p>
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-slate-400 uppercase flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> Highest Package
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-emerald-700 mt-0.5">
                            {col.highestPackage}
                          </p>
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-slate-400 uppercase">
                            Average Package
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                            {col.averagePackage}
                          </p>
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-slate-400 uppercase">
                            Courses / Approval
                          </span>
                          <p className="text-xs font-semibold text-slate-700 mt-0.5 truncate">
                            {col.coursesSummary}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons (Blue Theme matching site Apply CTA) */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {col.examsAccepted.map((exam) => (
                          <span
                            key={exam}
                            className="px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-100 text-slate-600"
                          >
                            {exam}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5 ml-auto">
                        <Link
                          href={`/colleges/${col.slug}`}
                          className="px-4 py-2 rounded-xl border border-slate-300 hover:border-[#0a509c] text-slate-700 hover:text-[#0a509c] font-bold text-xs sm:text-sm transition-colors"
                        >
                          Fees & Cutoff
                        </Link>
                        <button
                          type="button"
                          onClick={() => triggerAdmissionModal(col.streamLabel)}
                          className="px-5 py-2 rounded-xl bg-[#0a509c] hover:bg-[#083f7d] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── LOCAL AREA GUIDE SECTION ── */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 className="font-outfit font-bold text-xl sm:text-2xl text-[#032b53] mb-4">
            {area.guide.heading}
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {area.guide.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {area.guide.highlights.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-bold text-[#032b53]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── AREA FAQs (Open SSR <details> so Googlebot reads 100% of Q&A) ── */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 className="font-outfit font-bold text-xl sm:text-2xl text-[#032b53] mb-5">
            Frequently Asked Questions — Colleges in {area.shortLabel}
          </h2>
          <div className="space-y-3">
            {area.faqs.map((faq, idx) => (
              <details
                key={idx}
                open
                className="group rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <summary className="flex items-center justify-between gap-3 font-bold text-sm sm:text-base text-[#032b53] cursor-pointer list-none">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── RELATED LOCATIONS INTERNAL LINKS ── */}
        {area.relatedLocations.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <h2 className="font-outfit font-bold text-lg sm:text-xl text-[#032b53] mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#0a509c]" />
              Explore Colleges in Other Popular Locations
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {area.relatedLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/colleges/location/${loc.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-[#0a509c]/40 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0a509c] transition-colors"
                >
                  <span>{loc.label}</span>
                  {typeof loc.count === "number" && (
                    <span className="text-[11px] font-bold text-slate-400">
                      ({loc.count})
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
