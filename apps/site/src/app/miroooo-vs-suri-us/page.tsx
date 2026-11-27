import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import {
  getToothbrushGuideUS,
  toothbrushGuideMetadataUS,
} from "@/data/toothbrushGuidesUS";

export const metadata: Metadata = toothbrushGuideMetadataUS("miroooo-vs-suri-us");

export default function Page() {
  const guide = getToothbrushGuideUS("miroooo-vs-suri-us");
  return <ElectricToothbrushesAdvertorial guide={guide} market="us" />;
}
