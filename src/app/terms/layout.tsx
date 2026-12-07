import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "The terms for working with StitchByte: services, payments, intellectual property, project delivery and the responsibilities of both sides. Read first.",
  path: "/terms",
});

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
