import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Restaurant Management System in Alwar",
  description:
    "QR menus, online ordering and a merchant dashboard in one restaurant management system from StitchByte. See how it works and request a demo for your restaurant.",
  path: "/restaurant",
});

export default function RestaurantLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StitchByte Restaurant Management System",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Complete restaurant management solution with QR-based digital menus, online ordering, merchant dashboards, and real-time analytics.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    publisher: {
      "@type": "Organization",
      name: "StitchByte",
      url: "https://stitchbyte.in",
    },
    url: "https://stitchbyte.in/restaurant",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
        }}
      />
      {children}
    </>
  );
}
