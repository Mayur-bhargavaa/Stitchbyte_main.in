import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("industries/startups");

export default function Page() {
  return <LandingPage k="industries/startups" />;
}
