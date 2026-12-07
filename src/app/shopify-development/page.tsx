import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("shopify-development");

export default function Page() {
  return <LandingPage k="shopify-development" />;
}
