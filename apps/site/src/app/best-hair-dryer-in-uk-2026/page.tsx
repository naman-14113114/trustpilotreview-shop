import type { Metadata } from "next";
import HairDryerAdvertorial from "@/legacy-pages/HairDryerAdvertorial";
import { getUkPageContext } from "@/lib/page-context";

export const metadata: Metadata = {
  title: "Best Hair Dryers UK (2026) | Top 5 Best Hair Dryer Reviews",
  description:
    "Compare the top 5 best hair dryers in the UK for 2026. Ranked for fast drying speed, heat control, attachments, hair protection and value.",
  alternates: {
    canonical: "/best-hair-dryer-in-uk-2026",
  },
};

export default function BestHairDryerInUK2026() {
  return <HairDryerAdvertorial market="uk" context={getUkPageContext()} />;
}
