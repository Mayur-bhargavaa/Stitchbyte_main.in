import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("automation");

export default function Page() {
  return <LandingPage k="automation" />;
}
