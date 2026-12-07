import type { Metadata } from "next";
import { metaDescription, withBrand } from "@/lib/seo";
import type { ReactNode } from "react";
import { AUTOMATION_ITEMS } from "@/data/automation-items";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = AUTOMATION_ITEMS.find((a) => a.slug === slug);

  if (!item) {
    return {
      title: "Automation System",
      description: "Explore our intelligent automation and AI systems at StitchByte.",
    };
  }

  // The root layout adds " | StitchByte" to the page title; social cards do not get the template.
  const plainTitle = `${item.title}: Video Walkthrough and Architecture`;
  const pageTitle = withBrand(plainTitle);
  const pageDescription = metaDescription(item.shortDescription);

  return {
    title: plainTitle,
    description: pageDescription,
    alternates: {
      canonical: `https://stitchbyte.in/automation/${item.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://stitchbyte.in/automation/${item.slug}`,
      siteName: "StitchByte",
      type: "website",
      images: [
        {
          url: item.videoPoster || "/og-image.png",
          width: 1200,
          height: 630,
          alt: item.title,
        },
      ],
    },
    twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: [item.videoPoster || "/og-image.png"] },
  };
}

export default function AutomationDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
