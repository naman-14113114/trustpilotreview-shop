import HairDryerAdvertorial from "@/legacy-pages/HairDryerAdvertorial";
import { getUsPageContext } from "@/lib/page-context";
import { getHairGuide, hairGuideMetadata } from "@/data/hairGuides";

const slug = "dyson-vs-shark-vs-muuhu-uk";
const guide = getHairGuide(slug);

export const metadata = hairGuideMetadata(slug, "us");

export default function Page() {
  return (
    <HairDryerAdvertorial
      market="us"
      context={getUsPageContext()}
      guide={guide}
    />
  );
}
