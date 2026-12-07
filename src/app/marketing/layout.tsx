import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Marketing and Creative Samples",
  description:
    "Samples of marketing creatives, social posts and campaign assets designed by StitchByte for businesses across industries. See the quality before you hire us.",
  path: "/marketing/samples",
});

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
