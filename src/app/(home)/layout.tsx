import { Metadata } from "next";

// Sets the canonical specifically for the homepage (https://stitchbyte.in/).
// This is needed because the page.tsx is "use client" and cannot export metadata.
// Title, social title and description match the root layout's default so the page says one thing.
const title = "StitchByte | Websites, Meta Ads, Automation and Design";
const description = "StitchByte is an Alwar-based digital agency. We build websites, run Meta Ads and social media, automate WhatsApp and CRM work, and design graphics and UI/UX.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "https://stitchbyte.in" },
    openGraph: {
        title,
        description,
        url: "https://stitchbyte.in",
        siteName: "StitchByte",
        images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "StitchByte: websites, Meta Ads, automation and design" }],
        type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};


export default function HomeMetadataLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
