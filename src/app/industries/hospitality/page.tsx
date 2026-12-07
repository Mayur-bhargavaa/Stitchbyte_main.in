import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("industries/hospitality");

export default function Page() {
  return <LandingPage k="industries/hospitality" />;
}
