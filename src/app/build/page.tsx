import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";
import HubPage from "@/components/landing/HubPage";


export const metadata: Metadata = pageMetadata({
  title: "Build: Websites, Stores, Software and Apps",
  description:
    "Websites, Shopify stores, custom software, mobile apps and UI/UX design from StitchByte. Basic sites from ₹25,000; Business Launch System from ₹39,999.",
  path: "/build",
});

export default function Page() {
  return (
    <HubPage
      path="/build"
      breadcrumb="Build"
      eyebrow="BUILD"
      h1="Build the website, store or product your business runs on."
      intro="We build websites, e-commerce stores, custom software, mobile apps and interfaces, and you own the code."
      cta={{ label: "Build My Digital Product", href: "/business-launch-system" }}
      waText="Hi StitchByte, I want to build a website or product for my business."
      cards={[
        { title: "Business Launch System", text: "A professional business website from Rs 39,999, built to capture enquiries.", href: "/business-launch-system" },
        { title: "Website development", text: "Business websites for first-time launches and redesigns.", href: "/website-development" },
        { title: "Shopify development", text: "Online stores set up for conversion, tracking and ads.", href: "/shopify-development" },
        { title: "Custom software", text: "Web apps, dashboards and integrations built around your process.", href: "/custom-software" },
        { title: "Ready-made software", text: "Prebuilt products with live demos and visible prices.", href: "/prebuilt" },
        { title: "UI/UX design", text: "Interfaces designed around real user tasks.", href: "/ui-ux" },
      ]}
    />
  );
}
