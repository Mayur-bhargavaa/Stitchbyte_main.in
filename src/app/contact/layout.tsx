import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = pageMetadata({
  title: "Contact Our Alwar Digital Agency",
  description:
    "Contact StitchByte in Alwar by call, WhatsApp, email or form. Tell us about your website, ads, automation or design project and we reply within 1 working hour.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact StitchByte",
    description:
      "Contact StitchByte for SEO, digital presence, web development, and UX/UI solutions.",
    url: "https://stitchbyte.in/contact",
    mainEntity: {
      "@type": "Organization",
      name: "StitchByte",
      email: "info@stitchbyte.in",
      telephone: "+919461330819",
      url: "https://stitchbyte.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.locality,
        addressRegion: BUSINESS.address.region,
        postalCode: BUSINESS.address.postalCode,
        addressCountry: BUSINESS.address.country,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
        }}
      />
      {children}
    </>
  );
}
