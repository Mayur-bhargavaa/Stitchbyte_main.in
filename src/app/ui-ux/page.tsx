import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("ui-ux");

export default function Page() {
  return <LandingPage k="ui-ux" />;
}
