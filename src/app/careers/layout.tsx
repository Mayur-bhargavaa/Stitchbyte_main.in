import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Careers at StitchByte",
  description:
    "Join StitchByte, an Alwar-based digital agency. See open roles in web development, design and marketing, and apply to work on projects for growing businesses.",
  path: "/careers",
});

export default function CareersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
