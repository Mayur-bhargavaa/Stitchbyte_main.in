import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Ready-made Software with Live Demos and Source Code",
  description:
    "Ready-made software with live demos, a one-time price and full source code, set up on your domain. Typically live in 24 to 48 hours with your content.",
  path: "/prebuilt",
});

export default function PrebuiltLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
