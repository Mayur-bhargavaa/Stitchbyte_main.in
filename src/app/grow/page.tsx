import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";
import HubPage from "@/components/landing/HubPage";


export const metadata: Metadata = pageMetadata({
  title: "Grow: SEO, Meta Ads and Digital Marketing",
  description:
    "SEO, Meta Ads, digital marketing and conversion tracking built around qualified enquiries. Meta Ads from ₹15,000 a month plus ad spend. Free growth audit.",
  path: "/grow",
});

export default function Page() {
  return (
    <HubPage
      path="/grow"
      breadcrumb="Grow"
      eyebrow="GROW"
      h1="Bring in customers you can see, track and follow up."
      intro="SEO, Meta Ads and content, connected to tracking and lead follow-up, so you know which channel brings real enquiries."
      cta={{ label: "Get Free Growth Audit", href: "/free-website-audit" }}
      waText="Hi StitchByte, I want a free growth audit for my business."
      cards={[
        { title: "SEO", text: "Technical and on-page SEO to bring organic enquiries.", href: "/seo" },
        { title: "Meta Ads", text: "Campaigns, landing pages and tracking that work together.", href: "/meta-ads" },
        { title: "Digital marketing", text: "SEO, ads and content planned as one system.", href: "/digital-marketing" },
        { title: "E-commerce growth", text: "Turn more store visitors into customers.", href: "/industries/ecommerce" },
        { title: "Hospitality growth", text: "Increase direct bookings and rely less on OTAs.", href: "/industries/hospitality" },
        { title: "Case studies", text: "How we worked with real businesses.", href: "/work" },
      ]}
    />
  );
}
