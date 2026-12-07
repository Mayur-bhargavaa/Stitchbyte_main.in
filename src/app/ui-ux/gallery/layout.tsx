import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Creative Gallery: Graphics and Media",
  description:
    "Browse graphics, social media creatives and media designed by StitchByte for businesses across industries, and see the quality of work before you hire us.",
  path: "/ui-ux/gallery",
});

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return children;
}
