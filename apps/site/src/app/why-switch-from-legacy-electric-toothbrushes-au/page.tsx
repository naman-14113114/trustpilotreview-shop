import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideAU,
  toothbrushGuideMetadataAU,
} from "@/data/toothbrushGuidesAU";

export const metadata: Metadata = toothbrushGuideMetadataAU("why-switch-from-legacy-electric-toothbrushes-au");

export default function Page() {
  const guide = getToothbrushGuideAU("why-switch-from-legacy-electric-toothbrushes-au");
  return <ElectricToothbrushesAdvertorial guide={guide} market="au" />;
}
