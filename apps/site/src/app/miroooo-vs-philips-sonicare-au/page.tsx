import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideAU,
  toothbrushGuideMetadataAU,
} from "@/data/toothbrushGuidesAU";

export const metadata: Metadata = toothbrushGuideMetadataAU("miroooo-vs-philips-sonicare-au");

export default function Page() {
  const guide = getToothbrushGuideAU("miroooo-vs-philips-sonicare-au");
  return <ElectricToothbrushesAdvertorial guide={guide} market="au" />;
}
