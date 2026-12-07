import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";
import type { ReactNode } from "react";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Websites, Ads, Automation and Design",
  description:
    "See StitchByte case studies across websites, ads, automation and design: the goal, what we did and the results, with every number approved by the client.",
  path: "/work",
});

export default function WorkLayout({ children }: { children: ReactNode }) {
  return children;
}
