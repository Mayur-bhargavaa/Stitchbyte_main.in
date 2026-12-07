import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = {
  ...pageMetadata({
  title: "Free Website Conversion Audit",
  description:
    "Find out why your website is not turning visitors into enquiries. Get a free conversion audit from StitchByte with a clear list of what to fix first, no cost.",
  path: "/free-website-audit",
}),
  // Paid-traffic landing page: keep out of search results until it has unique indexable content.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
