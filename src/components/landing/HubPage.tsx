import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";

export interface HubProps {
    path: string;
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    intro: string;
    cards: { title: string; text: string; href: string }[];
    cta: { label: string; href: string };
    waText: string;
}

/** Simple hub page: pillar heading, a grid of links to the pages beneath it, one CTA. */
export default function HubPage(p: HubProps) {
    const wa = `https://wa.me/919461330819?text=${encodeURIComponent(p.waText)}`;
    return (
        <div className="min-h-screen bg-white text-gray-900">
            <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: p.breadcrumb, path: p.path }])} />
            <Navbar />
            <header className="px-6 pt-32 pb-10 sm:pt-40">
                <div className="max-w-4xl mx-auto">
                    <p className="text-sm font-medium text-gray-500 mb-3">{p.eyebrow}</p>
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-950 leading-[1.12] mb-5">{p.h1}</h1>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">{p.intro}</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Link href={p.cta.href} className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors">
                            {p.cta.label}
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-300 font-medium rounded-full hover:bg-gray-50 transition-colors">
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            Talk on WhatsApp
                        </a>
                    </div>
                </div>
            </header>
            <main className="px-6 pb-24">
                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {p.cards.map((c) => (
                        <Link key={c.href} href={c.href} className="group p-6 rounded-3xl border border-gray-200 hover:border-gray-400 transition-colors flex flex-col">
                            <h2 className="text-lg font-bold text-gray-950 mb-2">{c.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">{c.text}</p>
                            <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-900">
                                Learn more
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}
