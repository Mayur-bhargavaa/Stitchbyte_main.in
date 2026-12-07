import type { Metadata } from "next";
import AuditLanding from "@/components/audit/AuditLanding";
import JsonLd, { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/components/JsonLd";
import { LANDING_PAGES } from "@/data/landing-pages";
import { pageMetadata } from "@/lib/page-meta";

/** Metadata for a page defined in src/data/landing-pages.ts. */
export function landingMetadata(key: string): Metadata {
    const e = LANDING_PAGES[key];
    return pageMetadata({ title: e.metaTitle, description: e.metaDescription, path: e.path });
}

/** Server wrapper: structured data plus the shared landing template. */
export default function LandingPage({ k }: { k: string }) {
    const e = LANDING_PAGES[k];
    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: e.breadcrumb, path: e.path }])} />
            <JsonLd data={faqJsonLd(e.config.faqs)} />
            {e.serviceName && <JsonLd data={serviceJsonLd(e.serviceName, e.metaDescription, e.path)} />}
            <AuditLanding c={e.config} />
        </>
    );
}
