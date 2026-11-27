import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideAU,
  toothbrushGuideMetadataAU,
} from "@/data/toothbrushGuidesAU";

export const metadata: Metadata = toothbrushGuideMetadataAU("miroooo-vs-oral-b-io3-au");

export default function Page() {
  const guide = getToothbrushGuideAU("miroooo-vs-oral-b-io3-au");
  return <ElectricToothbrushesAdvertorial guide={guide} market="au" />;
}
