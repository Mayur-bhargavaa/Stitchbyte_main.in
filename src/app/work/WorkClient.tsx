"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { MarketingStudyData } from "@/lib/content";
import { SERVICE_TABS, SERVICE_LABEL, publicBeforeAfter, studyService, type StudyService } from "@/lib/case-studies";

type Tab = "all" | StudyService;

export default function WorkClient({ studies }: { studies: MarketingStudyData[] }) {
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const filtered = useMemo(
    () => (activeTab === "all" ? studies : studies.filter((s) => studyService(s) === activeTab)),
    [studies, activeTab],
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="relative z-10">
        <Navbar />

        <section className="relative min-h-[55vh] bg-white text-gray-900 flex flex-col items-center justify-center px-6 pt-32 pb-20 overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-8 border border-gray-200">
              <Sparkles className="w-4 h-4" />
              All Work
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-950 text-center leading-[1.1] mb-6">
              Explore Everything
              <br />
              In One Place
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-500 font-normal max-w-2xl mx-auto leading-relaxed mb-10 text-center">
              Real projects across websites, ads, automation and design. Any number shown has been approved by the client.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {SERVICE_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                aria-pressed={activeTab === tab.value}
                className={`px-5 py-2.5 text-sm font-medium rounded-full border transition-colors ${
                  activeTab === tab.value
                    ? "bg-gray-900 border-gray-900 text-white"
                    : "bg-white border-gray-200 text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="max-w-2xl mx-auto text-center bg-white border border-gray-200 rounded-3xl p-8">
              <p className="text-gray-700 font-medium mb-2">
                {activeTab === "all" ? "No case studies yet." : `${SERVICE_LABEL[activeTab]} case studies are coming soon.`}
              </p>
              <p className="text-gray-500 mb-5">Ask us for examples of this kind of work and we will share them directly.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 underline underline-offset-4">
                Ask for examples
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((study) => {
                const service = studyService(study);
                const thumb = study.visualProof?.[0];
                const numbers = publicBeforeAfter(study);
                return (
                  <li key={study.id}>
                    <Link
                      href={`/marketing/${study.slug}`}
                      className="group h-full flex flex-col bg-white rounded-3xl border border-slate-200/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-slate-300 hover:-translate-y-1"
                    >
                      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                        {thumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={thumb} alt={`${study.brand} project`} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm font-medium" aria-hidden="true">
                            {study.brand}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col flex-1 p-6">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-3 text-xs font-semibold uppercase tracking-wider">
                          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">{SERVICE_LABEL[service]}</span>
                          <span className="text-slate-400">{study.industry}</span>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight mb-2">{study.brand}</h2>
                        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-4">{study.summary}</p>

                        {numbers.length > 0 && (
                          <dl className="grid gap-2 mb-4">
                            {numbers.map((n) => (
                              <div key={n.label} className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
                                <dt className="text-xs text-slate-500">{n.label}{n.period ? `, ${n.period}` : ""}</dt>
                                <dd className="text-sm font-semibold text-gray-900">{n.before} <span aria-hidden="true">→</span><span className="sr-only"> to </span> {n.after}</dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-gray-900">
                          Read the case study
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <Footer />
      </div>
    </div>
  );
}
