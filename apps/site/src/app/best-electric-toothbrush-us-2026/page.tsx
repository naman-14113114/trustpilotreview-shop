import type { Metadata } from "next";
import ElectricToothbrushesAdvertorial from "@/features/electric-toothbrushes/ElectricToothbrushesAdvertorial";
import { metadataForPath } from "@/lib/metadata";
import { toothbrushProductsUS } from "@/data/toothbrushes";

const canonical = "https://www.trustpilotreview.shop/best-electric-toothbrush-us-2026";

export const metadata: Metadata = {
  ...metadataForPath("/best-electric-toothbrush-us-2026"),
  title: "Best Electric Toothbrush US 2026: Top 5 Compared & Reviewed",
  description:
    "Compare the five best electric toothbrushes in the US for 2026 by price, battery life, pressure control, brush heads, warranties and overall value today.",
  keywords: [
    "best electric toothbrush",
    "best electric toothbrush us",
    "best electric toothbrush us 2026",
    "best electric toothbrushes usa",
    "top 5 electric toothbrushes us",
    "electric toothbrush reviews usa",
    "best electric toothbrush for sensitive gums",
    "miroooo brush x2",
    "miroooo brush x",
    "oral b io series 7 review",
    "philips sonicare 9900 prestige",
    "suri pro 2.0 review",
    "philips sonicare 7300 review",
  ],
  openGraph: {
    title: "Best Electric Toothbrush US 2026: Top 5 Compared & Reviewed",
    description:
      "Compare the five best electric toothbrushes in the US for 2026 by price, battery life, pressure control, brush heads, warranties and overall value today.",
    type: "article",
    url: canonical,
    siteName: "Trustpilot Review Shop",
    images: ["/img/toothbrushes/top-5-electric-toothbrushes-us.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Electric Toothbrush US 2026: Top 5 Compared & Reviewed",
    description:
      "Compare the five best electric toothbrushes in the US for 2026 by price, battery life, pressure control, brush heads, warranties and overall value today.",
    images: ["/img/toothbrushes/top-5-electric-toothbrushes-us.webp"],
  },
};

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: "Best Electric Toothbrush US 2026: Top 5 Compared",
        description:
          "A US buyer's comparison of five electric toothbrushes by price, features, battery, charging, warranty, return terms and replacement-head costs.",
        mainEntityOfPage: canonical,
        datePublished: "2026-09-02",
        dateModified: "2026-11-27",
        author: {
          "@type": "Organization",
          name: "TrustpilotReview editorial team",
          url: "https://www.trustpilotreview.shop/",
        },
        publisher: {
          "@type": "Organization",
          name: "TrustpilotReview",
          url: "https://www.trustpilotreview.shop/",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#top-five`,
        name: "Top 5 Electric Toothbrushes US 2026",
        numberOfItems: toothbrushProductsUS.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: toothbrushProductsUS.map((product) => ({
          "@type": "ListItem",
          position: product.rank,
          name: product.name,
          url: `${canonical}#rank-${product.rank}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.trustpilotreview.shop/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Best Electric Toothbrush US 2026",
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ElectricToothbrushesAdvertorial market="us" />
    </>
  );
}