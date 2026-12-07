import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "About Our Alwar Web and Marketing Agency",
  description:
    "Meet the StitchByte team in Alwar. We build websites, run Meta Ads and social media, automate WhatsApp and CRM work, and design graphics and UI/UX for you.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About StitchByte",
    description:
      "Meet the StitchByte team helping brands grow through SEO strategy, digital presence, modern web development, and intuitive UX/UI.",
    url: "https://stitchbyte.in/about",
    mainEntity: {
      "@type": "Organization",
      name: "StitchByte",
      url: "https://stitchbyte.in",
      logo: "https://stitchbyte.in/logo-stitchbyte.png",
      foundingDate: "2024",
      founder: [
        {
          "@type": "Person",
          name: "Mayur Bhargava",
          jobTitle: "Founder & CTO",
          url: "https://github.com/Mayur-bhargavaa",
        },
        {
          "@type": "Person",
          name: "Vinita Bhargava",
          jobTitle: "Co-Founder & CEO",
          url: "https://www.linkedin.com/in/vinita-bhargava-46a533390/",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Alwar",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      knowsAbout: [
        "SEO",
        "Web Development",
        "UX/UI Design",
        "Digital Marketing",
        "Next.js",
        "React",
        "TypeScript",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
        }}
      />
      {children}
    </>
  );
}
