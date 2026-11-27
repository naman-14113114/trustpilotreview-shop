import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideUS,
  toothbrushGuideMetadataUS,
} from "@/data/toothbrushGuidesUS";

export const metadata: Metadata = toothbrushGuideMetadataUS("why-switch-from-legacy-electric-toothbrushes-us");

export default function Page() {
  const guide = getToothbrushGuideUS("why-switch-from-legacy-electric-toothbrushes-us");
  return <ElectricToothbrushesAdvertorial guide={guide} market="us" />;
}
