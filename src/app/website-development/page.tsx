import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("website-development");

export default function Page() {
  return <LandingPage k="website-development" />;
}
