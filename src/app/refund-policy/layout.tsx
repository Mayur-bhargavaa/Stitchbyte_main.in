import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Cancellation and Refund Policy",
  description:
    "StitchByte's cancellation and refund policy: how project cancellation, milestones and refunds work for websites, design, ads and automation services we provide.",
  path: "/refund-policy",
});

export default function RefundLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
