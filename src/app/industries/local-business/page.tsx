import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("industries/local-business");

export default function Page() {
  return <LandingPage k="industries/local-business" />;
}
