import type { Metadata } from "next";
import Script from "next/script";
import BestLedFaceMaskAdvertorial from "@/legacy-pages/BestLedFaceMaskAdvertorial";
import { getUkPageContext } from "@/lib/page-context";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = {
  ...metadataForPath("/best-led-face-mask"),
  title: "Best LED Face Mask (2026) | Top 5 Best LED Face Masks Tested UK",
  description:
    "Compare the top 5 best LED face masks in the UK for 2026. Independently tested for red & near-infrared wavelengths, face and neck coverage, safety, comfort, and value.",
  keywords: [
    "best led face mask",
    "best led face masks",
    "best led face mask uk",
    "best led face mask 2026",
    "led face mask",
    "best light led face mask",
    "best led face mask therapy",
    "best led light therapy face mask",
    "best led face mask for wrinkles",
    "best red light face mask",
    "best at home led face mask",
    "led light face mask therapy",
    "buudy 7 colour led face mask",
    "led face and neck mask",
  ],
  openGraph: {
    title: "Best LED Face Mask (2026) | Top 5 Best LED Face Masks Tested UK",
    description:
      "Compare the top 5 best LED face masks in the UK for 2026. Independently tested for red & near-infrared wavelengths, face and neck coverage, safety, comfort, and value.",
    type: "article",
    url: "https://www.trustpilotreview.shop/best-led-face-mask",
    siteName: "Trustpilot Review Shop",
    images: ["/img/TOP 5 LED Mask uk.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best LED Face Mask (2026) | Top 5 Best LED Face Masks Tested UK",
    description:
      "Compare the top 5 best LED face masks in the UK for 2026. Independently tested for red & near-infrared wavelengths, face and neck coverage, safety, comfort, and value.",
    images: ["/img/TOP 5 LED Mask uk.png"],
  },
};

export default function Page() {
  return (
    <>
      <BestLedFaceMaskAdvertorial
        market="uk"
        keywordVariant="best-led-face-mask"
        context={getUkPageContext()}
      />
      <Script
        id="buudy-exit-popup"
        src="/assets/buudy-exit-popup-20261104.js"
        strategy="afterInteractive"
      />
    </>
  );
}
