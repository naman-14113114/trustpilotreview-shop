import HairDryerAdvertorial from "@/legacy-pages/HairDryerAdvertorial";
import { hairLandingMetadata } from "@/lib/hairMarkets";
import { getUsPageContext } from "@/lib/page-context";

const path = "/best-hair-dryer-in-us-2026";
export const metadata = hairLandingMetadata(path, "us", "https://www.trustpilotreview.shop", "Trustpilot Review Shop");

export default function Page() {
  return <HairDryerAdvertorial market="us" pagePath={path} context={getUsPageContext()} />;
}
