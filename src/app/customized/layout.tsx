import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Custom Web Development in Alwar",
  description:
    "Custom websites, web apps and software built around your process by the StitchByte team in Alwar. Share your idea and get a written quote before you commit.",
  path: "/customized",
});

export default function CustomizedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
