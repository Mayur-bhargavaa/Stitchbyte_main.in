import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("meta-ads");

export default function Page() {
  return <LandingPage k="meta-ads" />;
}
