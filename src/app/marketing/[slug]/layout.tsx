import { Metadata } from "next";
import { metaDescription, withBrand } from "@/lib/seo";
import { notFound } from "next/navigation";
import connectDB from "@/lib/mongoose";
import MarketingCaseStudy from "@/models/MarketingCaseStudy";

const BASE_URL = "https://stitchbyte.in";

// ── Check if marketing case study exists ──────────────────────────────────────
async function checkStudyExists(slug: string) {
    try {
        await connectDB();
        const study = await MarketingCaseStudy.findOne({ slug, isActive: true }).select("brand summary").lean() as { brand: string; summary?: string } | null;
        return study;
    } catch {
        return null;
    }
}

// ── SEO Metadata (server-rendered) ─────────────────────────────────────────
export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const study = await checkStudyExists(slug);

    if (!study) {
        return {
            title: "Case Study Not Found",
            robots: { index: false },
        };
    }

    const canonicalUrl = `${BASE_URL}/marketing/${slug}`;

    const pageTitle = withBrand(`${study.brand} Case Study`);
    const pageDescription = metaDescription(study.summary) || `Case study detailing the goal, the work and the results for ${study.brand} by StitchByte.`;

    return {
        title: pageTitle,
        description: pageDescription,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: pageTitle,
            description: pageDescription,
            url: canonicalUrl,
            siteName: "StitchByte",
            type: "website",
            images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${study.brand} Case Study` }],
        },
        twitter: {
            card: "summary_large_image",
            title: pageTitle,
            description: pageDescription,
            images: ["/og-image.png"],
        },
    };
}

// ── Layout (Server Component) ────────────────────────────────────────────────
// If study doesn't exist, we call notFound() on the server to return a real 404
export default async function MarketingStudyLayout(
    { children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const study = await checkStudyExists(slug);

    if (!study) {
        notFound();
    }

    return <>{children}</>;
}
