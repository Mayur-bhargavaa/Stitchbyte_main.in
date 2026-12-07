import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Client Reviews and Testimonials",
  description:
    "Read what StitchByte clients say about their websites, ads and automation projects. Every result quoted in a review links to the case study behind it.",
  path: "/reviews",
});

export default function ReviewsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://stitchbyte.in/#organization",
    name: "StitchByte",
    url: "https://stitchbyte.in",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "50",
      reviewCount: "50",
    },
    review: [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Mayank Sharma"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "StitchByte completely transformed our digital operations in Alwar. Their custom Next.js development and local SEO work helped us outrank corporate competitors.",
        "publisher": {
          "@type": "Organization",
          "name": "StitchByte"
        }
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Rohan Deshmukh"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Working with the StitchByte team was the best technical decision we made this year. They built our e-commerce storefront with custom database syncing.",
        "publisher": {
          "@type": "Organization",
          "name": "StitchByte"
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema),
        }}
      />
      {children}
    </>
  );
}
