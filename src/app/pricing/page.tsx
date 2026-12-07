import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { PRICES } from "@/data/prices";


export const metadata: Metadata = pageMetadata({
  title: "Pricing: Starter, Growth and Custom",
  description:
    "Starting prices for websites, Meta Ads, social media, design and automation, with what is included. Larger projects are quoted in writing after a short call.",
  path: "/pricing",
});

// Only the Starter price is confirmed. Growth and Custom are quoted after a call, on purpose.
const tiers = [
  {
    name: "Starter",
    who: "For businesses establishing their digital presence.",
    price: "From Rs 39,999",
    note: "Business Launch System",
    points: ["Professional business website", "Responsive design", "Enquiry form and WhatsApp button", "Basic SEO and analytics setup", "Source code ownership"],
    cta: { label: "See what is included", href: "/business-launch-system" },
  },
  {
    name: "Growth",
    who: "For businesses that want to generate leads.",
    price: "Quoted after an audit",
    note: "Website improvements plus SEO and Meta Ads",
    points: ["Free audit first", "Tracking and landing pages", "SEO and Meta Ads, as needed", "Lead follow-up setup", "Clear monthly reporting"],
    cta: { label: "Get a free growth audit", href: "/free-website-audit" },
  },
  {
    name: "Custom",
    who: "For software, automation and complex integrations.",
    price: "Quoted after discovery",
    note: "Scoped to your process",
    points: ["Web and mobile software", "AI agents and WhatsApp automation", "CRM and API integrations", "Written scope and quote", "Source code ownership"],
    cta: { label: "Talk to StitchByte", href: "/contact" },
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <Navbar />
      <header className="px-6 pt-32 pb-10 sm:pt-40">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-950 leading-[1.12] mb-5">Clear starting point. Honest quotes for the rest.</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            We publish the price where we can fix it. Larger projects depend on what you need, so we quote them in writing, with what is included and what is not, before you commit.
          </p>
        </div>
      </header>
      <main className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5">
          {tiers.map((t) => (
            <section key={t.name} className="p-7 rounded-3xl border border-gray-200 flex flex-col">
              <h2 className="text-xl font-bold text-gray-950">{t.name}</h2>
              <p className="text-sm text-gray-600 mt-1 mb-5">{t.who}</p>
              <p className="text-3xl font-bold text-gray-950">{t.price}</p>
              <p className="text-sm text-gray-500 mb-6">{t.note}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {t.points.map((x) => (
                  <li key={x} className="flex gap-3 text-gray-700 text-sm"><Check className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />{x}</li>
                ))}
              </ul>
              <Link href={t.cta.href} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors">
                {t.cta.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </section>
          ))}
        </div>
        <section className="max-w-6xl mx-auto mt-16" aria-labelledby="service-prices">
          <h2 id="service-prices" className="text-2xl font-bold text-gray-950 mb-6">Starting price by service</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { p: PRICES.websiteBasic, href: "/website-development" },
              { p: PRICES.businessLaunch, href: "/business-launch-system" },
              { p: PRICES.metaAds, href: "/meta-ads" },
              { p: PRICES.socialDesign, href: "/ui-ux" },
              { p: PRICES.automation, href: "/automation" },
            ].map(({ p, href }) => (
              <Link key={p.label} href={href} className="block rounded-2xl border border-gray-200 p-5 hover:border-gray-400 transition-colors">
                <span className="block text-sm text-gray-500">{p.label}</span>
                <span className="block text-2xl font-bold text-gray-950">{p.price}</span>
                <span className="block text-sm text-gray-500 mt-1">{p.unit}</span>
              </Link>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4">GST is charged as applicable. Final prices depend on scope and are confirmed in the written quote.</p>
        </section>
        <p className="max-w-3xl mx-auto text-sm text-gray-500 text-center mt-10">
          Hosting, domain and maintenance terms are confirmed in the written quote.
        </p>
      </main>
      <Footer />
    </div>
  );
}
