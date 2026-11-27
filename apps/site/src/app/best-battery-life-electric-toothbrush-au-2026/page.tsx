import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideAU,
  toothbrushGuideMetadataAU,
} from "@/data/toothbrushGuidesAU";

export const metadata: Metadata = toothbrushGuideMetadataAU("best-battery-life-electric-toothbrush-au-2026");

export default function Page() {
  const guide = getToothbrushGuideAU("best-battery-life-electric-toothbrush-au-2026");
  return <ElectricToothbrushesAdvertorial guide={guide} market="au" />;
}
