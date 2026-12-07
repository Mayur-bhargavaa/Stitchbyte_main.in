import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How StitchByte collects, uses and protects your personal data, including cookies and tracking, your rights, and how to contact us about your information.",
  path: "/privacy",
});

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
