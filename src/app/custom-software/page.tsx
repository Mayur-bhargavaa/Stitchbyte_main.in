import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("custom-software");

export default function Page() {
  return <LandingPage k="custom-software" />;
}
