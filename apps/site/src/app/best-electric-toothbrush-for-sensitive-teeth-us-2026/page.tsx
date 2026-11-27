import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideUS,
  toothbrushGuideMetadataUS,
} from "@/data/toothbrushGuidesUS";

export const metadata: Metadata = toothbrushGuideMetadataUS("best-electric-toothbrush-for-sensitive-teeth-us-2026");

export default function Page() {
  const guide = getToothbrushGuideUS("best-electric-toothbrush-for-sensitive-teeth-us-2026");
  return <ElectricToothbrushesAdvertorial guide={guide} market="us" />;
}
