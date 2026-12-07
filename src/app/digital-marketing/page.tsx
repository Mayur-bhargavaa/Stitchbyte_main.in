import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("digital-marketing");

export default function Page() {
  return <LandingPage k="digital-marketing" />;
}
