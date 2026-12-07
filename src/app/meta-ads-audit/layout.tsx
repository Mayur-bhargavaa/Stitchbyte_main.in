import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = {
  ...pageMetadata({
  title: "Free Meta Ads Funnel Audit",
  description:
    "Spending on Meta Ads but not getting customers? Get a free audit of your campaign, creative, landing page and tracking from StitchByte, with no obligation.",
  path: "/meta-ads-audit",
}),
  // Paid-traffic landing page: keep out of search results until it has unique indexable content.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
