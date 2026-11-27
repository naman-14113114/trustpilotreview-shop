import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideUS,
  toothbrushGuideMetadataUS,
} from "@/data/toothbrushGuidesUS";

export const metadata: Metadata = toothbrushGuideMetadataUS("best-battery-life-electric-toothbrush-us-2026");

export default function Page() {
  const guide = getToothbrushGuideUS("best-battery-life-electric-toothbrush-us-2026");
  return <ElectricToothbrushesAdvertorial guide={guide} market="us" />;
}
