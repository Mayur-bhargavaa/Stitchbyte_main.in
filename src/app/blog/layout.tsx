import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Digital Growth and SEO Insights in Alwar",
  description:
    "Practical guides from StitchByte on websites, Meta Ads, SEO and WhatsApp automation to help businesses in Alwar, Jaipur and across India get more enquiries.",
  path: "/blog",
});

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
