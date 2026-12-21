import HairDryerAdvertorial from "@/legacy-pages/HairDryerAdvertorial";
import { getUsPageContext } from "@/lib/page-context";
import { getHairGuide, hairGuideMetadata } from "@/data/hairGuides";

const slug = "muuhu-vs-shark-speedstyle-pro-uk";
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
