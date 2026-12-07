import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = {
  ...pageMetadata({
  title: "Free Business Automation Audit",
  description:
    "Find the repetitive work, WhatsApp bottlenecks and slow lead follow-up you can automate. Get a free business automation audit from StitchByte, no obligation.",
  path: "/free-automation-audit",
}),
  // Paid-traffic landing page: keep out of search results until it has unique indexable content.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
