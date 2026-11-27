import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideAU,
  toothbrushGuideMetadataAU,
} from "@/data/toothbrushGuidesAU";

export const metadata: Metadata = toothbrushGuideMetadataAU("miroooo-brush-x-au-review-2026");

export default function Page() {
  const guide = getToothbrushGuideAU("miroooo-brush-x-au-review-2026");
  return <ElectricToothbrushesAdvertorial guide={guide} market="au" />;
}
