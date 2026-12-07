import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("industries/ecommerce");

export default function Page() {
  return <LandingPage k="industries/ecommerce" />;
}
