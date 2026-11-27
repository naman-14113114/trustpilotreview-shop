import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/brand";
import {
  MIROOOO_X_DATASET_AU,
  toothbrushProductsAU,
  type RankedToothbrushProduct,
} from "./toothbrushes";
import {
  toothbrushGuides,
  type ToothbrushGuide,
  type ToothbrushGuideSlug,
  type ToothbrushGuideGroup,
  type ToothbrushComparisonRow,
  type ToothbrushBuyerBlock,
  type ToothbrushDrOliviaVerdict,
  type ToothbrushFAQ,
  type ToothbrushGuideProduct,
} from "./toothbrushGuides";

export const MIROOOO_URL = "https://www.trymiroooo.com/products/miroooo-x2?market=au";

export type ToothbrushGuideSlugAU =
  | "miroooo-vs-oral-b-io6-au"
  | "miroooo-vs-philips-sonicare-au"
  | "miroooo-vs-suri-au"
  | "miroooo-vs-oral-b-io3-au"
  | "why-switch-from-legacy-electric-toothbrushes-au"
  | "best-lightweight-electric-toothbrush-au-2026"
  | "best-battery-life-electric-toothbrush-au-2026"
  | "best-quiet-electric-toothbrush-au-2026"
  | "most-durable-electric-toothbrush-au-2026"
  | "best-electric-toothbrush-for-sensitive-teeth-au-2026"
  | "best-electric-toothbrush-for-braces-au-2026"
  | "best-travel-electric-toothbrush-au-2026"
  | "miroooo-brush-x-au-review-2026";

export const MIROOOO_PACKAGE_CONTENTS_AU = {
  totalValue: "$69",
  items: [
    {
      name: "Luxury Travel Case",
      value: "$30",
      image: "/img/toothbrushes/miroooo-brush-x2-luxury-travel-case-gift.webp",
      description: "Slim aerospace-grade travel protection case",
    },
    {
      name: "Wall-Mounted Storage",
      value: "$20",
      image: "/img/toothbrushes/miroooo-brush-x2-wall-mounted-storage-dock-gift.webp",
      description: "Seamless magnetic bathroom wall dock cradle",
    },
    {
      name: "Free Brush Heads",
      value: "$19",
      image: "/img/toothbrushes/miroooo-brush-x2-free-brush-heads-gift.webp",
      description: "High-density micro-diamond replacement brush heads",
    },
  ],
};

export const MIROOOO_GIFT_BUNDLE_AU = MIROOOO_PACKAGE_CONTENTS_AU;

function transformAU(text: string): string {
  if (!text) return text;
  return text
    .replace(/£69/g, "$129")
    .replace(/£139/g, "$259")
    .replace(/£35/g, "$69")
    .replace(/£16/g, "$30")
    .replace(/£10/g, "$20")
    .replace(/£9(?!\d)/g, "$19")
    .replace(/£189\.99/g, "$299")
    .replace(/£199\.99/g, "$299")
    .replace(/£149\.99/g, "$249")
    .replace(/£119\.99/g, "$249")
    .replace(/£95/g, "$150")
    .replace(/£79\.99/g, "$119")
    .replace(/\bUK\b/g, "AU")
    .replace(/\bBritish\b/g, "Australian")
    .replace(/\bNHS\b/g, "ADA")
    .replace(/United Kingdom/g, "Australia")
    .replace(/high-street/gi, "retail")
    .replace(/high street/gi, "retail");
}

const UK_TO_AU_SLUGS: Record<ToothbrushGuideSlug, ToothbrushGuideSlugAU> = {
  "miroooo-vs-oral-b-io6": "miroooo-vs-oral-b-io6-au",
  "miroooo-vs-philips-sonicare": "miroooo-vs-philips-sonicare-au",
  "miroooo-vs-suri": "miroooo-vs-suri-au",
  "miroooo-vs-oral-b-io3": "miroooo-vs-oral-b-io3-au",
  "why-switch-from-legacy-electric-toothbrushes-uk": "why-switch-from-legacy-electric-toothbrushes-au",
  "best-lightweight-electric-toothbrush-uk-2026": "best-lightweight-electric-toothbrush-au-2026",
  "best-battery-life-electric-toothbrush-uk-2026": "best-battery-life-electric-toothbrush-au-2026",
  "best-quiet-electric-toothbrush-uk-2026": "best-quiet-electric-toothbrush-au-2026",
  "most-durable-electric-toothbrush-uk-2026": "most-durable-electric-toothbrush-au-2026",
  "best-electric-toothbrush-for-sensitive-teeth-uk-2026": "best-electric-toothbrush-for-sensitive-teeth-au-2026",
  "best-electric-toothbrush-for-braces-uk-2026": "best-electric-toothbrush-for-braces-au-2026",
  "best-travel-electric-toothbrush-uk-2026": "best-travel-electric-toothbrush-au-2026",
  "miroooo-brush-x-uk-review-2026": "miroooo-brush-x-au-review-2026",
};

export const toothbrushGuidesAU = Object.entries(toothbrushGuides).reduce(
  (acc, [ukSlug, ukGuide]) => {
    const auSlug = UK_TO_AU_SLUGS[ukSlug as ToothbrushGuideSlug];
    if (!auSlug) return acc;

    const isBattle = ukGuide.products.length === 2;
    let products: ToothbrushGuideProduct[];

    if (isBattle) {
      const compRank = ukGuide.products[1]?.rank ?? 2;
      const compProduct =
        toothbrushProductsAU.find((p) => p.rank === compRank) ||
        toothbrushProductsAU[compRank - 1];

      products = [
        {
          ...MIROOOO_X_DATASET_AU,
          rank: 1,
          isWinner: true,
          bestFor: transformAU(ukGuide.products[0]?.bestFor || ""),
        },
        {
          ...compProduct,
          isWinner: false,
          bestFor: transformAU(ukGuide.products[1]?.bestFor || ""),
          watchouts: ukGuide.products[1]?.watchouts?.map(transformAU),
        },
      ];
    } else {
      products = toothbrushProductsAU;
    }

    acc[auSlug] = {
      slug: auSlug,
      group: ukGuide.group,
      cardCode: transformAU(ukGuide.cardCode),
      cardTitle: transformAU(ukGuide.cardTitle),
      cardDescription: transformAU(ukGuide.cardDescription),
      seoTitle: transformAU(ukGuide.seoTitle),
      seoDescription: transformAU(ukGuide.seoDescription),
      eyebrow: transformAU(ukGuide.eyebrow),
      headline: transformAU(ukGuide.headline),
      subheadline: transformAU(ukGuide.subheadline),
      heroImage: ukGuide.heroImage,
      heroAlt: transformAU(ukGuide.heroAlt),
      quickTake: transformAU(ukGuide.quickTake),
      drOliviaVerdict: {
        ...ukGuide.drOliviaVerdict,
        quote: transformAU(ukGuide.drOliviaVerdict.quote),
        clinicalRationale: ukGuide.drOliviaVerdict.clinicalRationale
          ? transformAU(ukGuide.drOliviaVerdict.clinicalRationale)
          : undefined,
        recommendation: ukGuide.drOliviaVerdict.recommendation
          ? transformAU(ukGuide.drOliviaVerdict.recommendation)
          : undefined,
      },
      intro: ukGuide.intro.map(transformAU),
      criteria: ukGuide.criteria.map(transformAU),
      winnerBullets: ukGuide.winnerBullets.map(transformAU),
      comparisonRows: ukGuide.comparisonRows.map((row) => ({
        feature: transformAU(row.feature),
        miroooo: transformAU(row.miroooo),
        competitor: transformAU(row.competitor),
        whyItMatters: transformAU(row.whyItMatters),
        advantage: row.advantage,
      })),
      buyerBlocks: ukGuide.buyerBlocks.map((block) => ({
        title: transformAU(block.title),
        body: transformAU(block.body),
      })),
      products,
      faqs: ukGuide.faqs.map((faq) => ({
        question: transformAU(faq.question),
        answer: transformAU(faq.answer),
      })),
    };

    return acc;
  },
  {} as Record<ToothbrushGuideSlugAU, ToothbrushGuide>,
);

export const toothbrushGuideSlugsAU = Object.keys(
  toothbrushGuidesAU,
) as ToothbrushGuideSlugAU[];

export function getToothbrushGuideAU(slug: ToothbrushGuideSlugAU): ToothbrushGuide {
  return toothbrushGuidesAU[slug];
}

export function toothbrushGuideMetadataAU(slug: ToothbrushGuideSlugAU): Metadata {
  const guide = getToothbrushGuideAU(slug);
  const path = `/${slug}`;
  const url = `${SITE_URL}${path}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: guide.seoTitle,
    description: guide.seoDescription,
    authors: [{ name: `${SITE_NAME} editorial team` }],
    alternates: {
      canonical: path,
      languages: {
        "en-AU": path,
        "x-default": path,
      },
    },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      type: "article",
      url,
      siteName: SITE_NAME,
      images: [guide.heroImage || "/img/toothbrushes/top-5-electric-toothbrushes-uk.webp"],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: [guide.heroImage || "/img/toothbrushes/top-5-electric-toothbrushes-uk.webp"],
    },
  };
}
