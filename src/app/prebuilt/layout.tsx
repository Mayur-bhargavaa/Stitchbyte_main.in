import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Ready-made Software You Can Launch in 48 Hours",
  description:
    "Ready-made software with live demos, a one-time price, full source code and set-up on your domain. Explore StitchByte's solutions and typically live within 24 to 48 hours once we have your domain, hosting access and content.",
  path: "/prebuilt",
});

export default function PrebuiltLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
