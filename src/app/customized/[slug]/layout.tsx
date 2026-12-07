import { Metadata } from "next";
import { metaDescription, withBrand } from "@/lib/seo";
import { notFound } from "next/navigation";
import connectDB from "@/lib/mongoose";
import CustomProject from "@/models/CustomProject";
import { cleanSlug } from "@/lib/slug";

const BASE_URL = "https://stitchbyte.in";

// ── Check if project exists ──────────────────────────────────────────────────
// Route params can arrive URL-encoded (slugs like "watch:-stream,-play-&-chat"), so decode first.
function decodeSlug(raw: string) {
    try { return decodeURIComponent(raw); } catch { return raw; }
}

async function checkProjectExists(rawSlug: string) {
    const slug = decodeSlug(rawSlug);
    try {
        await connectDB();
        type P = { title: string; description?: string; slug?: string };
        let project = await CustomProject.findOne({ slug, isActive: true }).select("title description slug").lean() as P | null;
        if (!project) {
            const wanted = cleanSlug(slug);
            const all = await CustomProject.find({ isActive: true }).select("title description slug").lean() as P[];
            project = all.find((p) => cleanSlug(p.slug || "") === wanted) || null;
        }
        return project;
    } catch {
        return null;
    }
}

// ── SEO Metadata (server-rendered) ─────────────────────────────────────────
export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug: rawSlug } = await params;
    const slug = decodeSlug(rawSlug);
    const project = await checkProjectExists(slug);

    if (!project) {
        return {
            title: "Project Not Found",
            robots: { index: false },
        };
    }

    const canonicalUrl = `${BASE_URL}/customized/${cleanSlug(slug)}`;
    const pageTitle = withBrand(`${project.title} | Custom Software Case Study`);
    const pageDescription = metaDescription(project.description) || `Case study detailing how StitchByte designed and built the custom digital platform ${project.title}.`;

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
            images: [{ url: "/og-image.png", width: 1200, height: 630, alt: project.title }],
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
// If project doesn't exist, we call notFound() on the server to return a real 404
export default async function CustomizedProjectLayout(
    { children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const project = await checkProjectExists(slug);

    if (!project) {
        notFound();
    }

    return <>{children}</>;
}
