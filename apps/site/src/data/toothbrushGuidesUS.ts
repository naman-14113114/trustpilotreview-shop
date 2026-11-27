import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/brand";
import {
  MIROOOO_X_DATASET_US,
  toothbrushProductsUS,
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

export const MIROOOO_URL = "https://www.trymiroooo.com/products/miroooo-x2?market=intl";

export type ToothbrushGuideSlugUS =
  | "miroooo-vs-oral-b-io6-us"
  | "miroooo-vs-philips-sonicare-us"
  | "miroooo-vs-suri-us"
  | "miroooo-vs-oral-b-io3-us"
  | "why-switch-from-legacy-electric-toothbrushes-us"
  | "best-lightweight-electric-toothbrush-us-2026"
  | "best-battery-life-electric-toothbrush-us-2026"
  | "best-quiet-electric-toothbrush-us-2026"
  | "most-durable-electric-toothbrush-us-2026"
  | "best-electric-toothbrush-for-sensitive-teeth-us-2026"
  | "best-electric-toothbrush-for-braces-us-2026"
  | "best-travel-electric-toothbrush-us-2026"
  | "miroooo-brush-x-us-review-2026";

export const MIROOOO_PACKAGE_CONTENTS_US = {
  totalValue: "$45",
  items: [
    {
      name: "Luxury Travel Case",
      value: "$20",
      image: "/img/toothbrushes/miroooo-brush-x2-luxury-travel-case-gift.webp",
      description: "Slim aerospace-grade travel protection case",
    },
    {
      name: "Wall-Mounted Storage",
      value: "$15",
      image: "/img/toothbrushes/miroooo-brush-x2-wall-mounted-storage-dock-gift.webp",
      description: "Seamless magnetic bathroom wall dock cradle",
    },
    {
      name: "Free Brush Heads",
      value: "$10",
      image: "/img/toothbrushes/miroooo-brush-x2-free-brush-heads-gift.webp",
      description: "High-density micro-diamond replacement brush heads",
    },
  ],
};

export const MIROOOO_GIFT_BUNDLE_US = MIROOOO_PACKAGE_CONTENTS_US;

function transformUS(text: string): string {
  if (!text) return text;
  return text
    .replace(/£69/g, "$85")
    .replace(/£139/g, "$179")
    .replace(/£35/g, "$45")
    .replace(/£16/g, "$20")
    .replace(/£10/g, "$15")
    .replace(/£9(?!\d)/g, "$10")
    .replace(/£189\.99/g, "$199.99")
    .replace(/£199\.99/g, "$199.99")
    .replace(/£149\.99/g, "$149.99")
    .replace(/£119\.99/g, "$149.99")
    .replace(/£95/g, "$95")
    .replace(/£79\.99/g, "$79.99")
    .replace(/\bUK\b/g, "US")
    .replace(/\bBritish\b/g, "American")
    .replace(/\bNHS\b/g, "ADA")
    .replace(/United Kingdom/g, "United States")
    .replace(/high-street/gi, "retail")
    .replace(/high street/gi, "retail");
}

const UK_TO_US_SLUGS: Record<ToothbrushGuideSlug, ToothbrushGuideSlugUS> = {
  "miroooo-vs-oral-b-io6": "miroooo-vs-oral-b-io6-us",
  "miroooo-vs-philips-sonicare": "miroooo-vs-philips-sonicare-us",
  "miroooo-vs-suri": "miroooo-vs-suri-us",
  "miroooo-vs-oral-b-io3": "miroooo-vs-oral-b-io3-us",
  "why-switch-from-legacy-electric-toothbrushes-uk": "why-switch-from-legacy-electric-toothbrushes-us",
  "best-lightweight-electric-toothbrush-uk-2026": "best-lightweight-electric-toothbrush-us-2026",
  "best-battery-life-electric-toothbrush-uk-2026": "best-battery-life-electric-toothbrush-us-2026",
  "best-quiet-electric-toothbrush-uk-2026": "best-quiet-electric-toothbrush-us-2026",
  "most-durable-electric-toothbrush-uk-2026": "most-durable-electric-toothbrush-us-2026",
  "best-electric-toothbrush-for-sensitive-teeth-uk-2026": "best-electric-toothbrush-for-sensitive-teeth-us-2026",
  "best-electric-toothbrush-for-braces-uk-2026": "best-electric-toothbrush-for-braces-us-2026",
  "best-travel-electric-toothbrush-uk-2026": "best-travel-electric-toothbrush-us-2026",
  "miroooo-brush-x-uk-review-2026": "miroooo-brush-x-us-review-2026",
};

export const toothbrushGuidesUS = Object.entries(toothbrushGuides).reduce(
  (acc, [ukSlug, ukGuide]) => {
    const usSlug = UK_TO_US_SLUGS[ukSlug as ToothbrushGuideSlug];
    if (!usSlug) return acc;

    const isBattle = ukGuide.products.length === 2;
    let products: ToothbrushGuideProduct[];

    if (isBattle) {
      const compRank = ukGuide.products[1]?.rank ?? 2;
      const compProduct =
        toothbrushProductsUS.find((p) => p.rank === compRank) ||
        toothbrushProductsUS[compRank - 1];

      products = [
        {
          ...MIROOOO_X_DATASET_US,
          rank: 1,
          isWinner: true,
          bestFor: transformUS(ukGuide.products[0]?.bestFor || ""),
        },
        {
          ...compProduct,
          isWinner: false,
          bestFor: transformUS(ukGuide.products[1]?.bestFor || ""),
          watchouts: ukGuide.products[1]?.watchouts?.map(transformUS),
        },
      ];
    } else {
      products = toothbrushProductsUS;
    }

    acc[usSlug] = {
      slug: usSlug,
      group: ukGuide.group,
      cardCode: transformUS(ukGuide.cardCode),
      cardTitle: transformUS(ukGuide.cardTitle),
      cardDescription: transformUS(ukGuide.cardDescription),
      seoTitle: transformUS(ukGuide.seoTitle),
      seoDescription: transformUS(ukGuide.seoDescription),
      eyebrow: transformUS(ukGuide.eyebrow),
      headline: transformUS(ukGuide.headline),
      subheadline: transformUS(ukGuide.subheadline),
      heroImage: ukGuide.heroImage,
      heroAlt: transformUS(ukGuide.heroAlt),
      quickTake: transformUS(ukGuide.quickTake),
      drOliviaVerdict: {
        ...ukGuide.drOliviaVerdict,
        quote: transformUS(ukGuide.drOliviaVerdict.quote),
        clinicalRationale: ukGuide.drOliviaVerdict.clinicalRationale
          ? transformUS(ukGuide.drOliviaVerdict.clinicalRationale)
          : undefined,
        recommendation: ukGuide.drOliviaVerdict.recommendation
          ? transformUS(ukGuide.drOliviaVerdict.recommendation)
          : undefined,
      },
      intro: ukGuide.intro.map(transformUS),
      criteria: ukGuide.criteria.map(transformUS),
      winnerBullets: ukGuide.winnerBullets.map(transformUS),
      comparisonRows: ukGuide.comparisonRows.map((row) => ({
        feature: transformUS(row.feature),
        miroooo: transformUS(row.miroooo),
        competitor: transformUS(row.competitor),
        whyItMatters: transformUS(row.whyItMatters),
        advantage: row.advantage,
      })),
      buyerBlocks: ukGuide.buyerBlocks.map((block) => ({
        title: transformUS(block.title),
        body: transformUS(block.body),
      })),
      products,
      faqs: ukGuide.faqs.map((faq) => ({
        question: transformUS(faq.question),
        answer: transformUS(faq.answer),
      })),
    };

    return acc;
  },
  {} as Record<ToothbrushGuideSlugUS, ToothbrushGuide>,
);

export const toothbrushGuideSlugsUS = Object.keys(
  toothbrushGuidesUS,
) as ToothbrushGuideSlugUS[];

export function getToothbrushGuideUS(slug: ToothbrushGuideSlugUS): ToothbrushGuide {
  return toothbrushGuidesUS[slug];
}

export function toothbrushGuideMetadataUS(slug: ToothbrushGuideSlugUS): Metadata {
  const guide = getToothbrushGuideUS(slug);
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
        "en-US": path,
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
