import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("seo");

export default function Page() {
  return <LandingPage k="seo" />;
}
