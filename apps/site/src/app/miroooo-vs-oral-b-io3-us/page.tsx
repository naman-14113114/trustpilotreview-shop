import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideUS,
  toothbrushGuideMetadataUS,
} from "@/data/toothbrushGuidesUS";

export const metadata: Metadata = toothbrushGuideMetadataUS("miroooo-vs-oral-b-io3-us");

export default function Page() {
  const guide = getToothbrushGuideUS("miroooo-vs-oral-b-io3-us");
  return <ElectricToothbrushesAdvertorial guide={guide} market="us" />;
}
