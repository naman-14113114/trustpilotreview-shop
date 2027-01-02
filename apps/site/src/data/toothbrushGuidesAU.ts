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
    // Specific multi-token phrases & accurate AU math FIRST
    .replace(
      /Miroooo Brush X2 saves £6 upfront while including complete premium accessories whereas Oral-B provides only 1 head\./g,
      "For just $18 more, Miroooo Brush X2 includes a Luxury Travel Case, Wall-Mounted Storage & Free Brush Heads whereas Oral-B provides only 1 head.",
    )
    .replace(
      /costs less upfront than the £75 iO3/g,
      "costs just $18 more upfront than the $119 iO3",
    )
    .replace(
      /For less than the £75 entry model, Miroooo Brush X2 \(£69\)/g,
      "For just $18 more than the $119 entry model, Miroooo Brush X2 ($137)",
    )
    .replace(/over £130 in upfront savings/g, "over $260 in upfront savings")
    .replace(/saves over £130 upfront/g, "saves over $260 upfront")
    .replace(/for over £130 less/g, "for over $260 less")
    .replace(/over £150 in upfront savings/g, "over $260 in upfront savings")
    .replace(/saves over £150 upfront/g, "saves over $260 upfront")
    .replace(/£10–£16 per A3 All-in-One head \(£24–£32 per 2-pack\)/g, "$20–$27 per A3 All-in-One head ($47–$54 per 2-pack)")
    .replace(/£10–£16/g, "$20–$27")
    .replace(/£24–£32/g, "$47–$54")
    .replace(/RRP £299\.99/g, "RRP $399+")
    .replace(/£14\.99 per 2-pack/g, "$40–$45 per 3-pack")
    .replace(/£14\.99 for 2 heads/g, "$40–$45 for 3 heads")
    .replace(/£8–£12 per iO replacement head \(£32–£48\/year\)/g, "$10–$20 per iO replacement head ($40–$80/year)")
    .replace(/£8–£12/g, "$10–$20")
    .replace(/£8 – £12/g, "$10 – $20")
    .replace(/£8 to £12/g, "$10 to $20")
    .replace(/£9–£12/g, "$12–$18")
    .replace(/£32–£48\/year/g, "$40–$80/year")
    .replace(/up to £48 per year/g, "up to $80 per year")
    .replace(/£30 to £50 every year/g, "$40 to $80 every year")
    .replace(/~£3\/head/g, "~$9.50/head")
    .replace(/£10\/head/g, "$10–$20/head")
    .replace(/£85 – £199\.99/g, "$150 – $399")
    .replace(/£85 to £199\.99 base price with £20–£40 add-on accessories/g, "$150 to $399 base price with $35–$75 add-on accessories")
    .replace(/£85 – £149\.99/g, "$150 – $399")
    .replace(/£85 to £149 base price with £20–£40 add-on accessories/g, "$150 to $399 base price with $35–$75 add-on accessories")
    .replace(/£20–£40 add-on/g, "$35–$75 add-on")
    .replace(/£20\+ add-on/g, "$35+ add-on")
    .replace(/RRP £349/g, "RRP $399+")
    .replace(/RRP £160/g, "RRP $199.99")
    // Individual prices
    .replace(/£69/g, "$137")
    .replace(/£139/g, "$274")
    .replace(/£199\.99/g, "$399")
    .replace(/£189\.99/g, "$399")
    .replace(/£179\.99/g, "$326")
    .replace(/£149\.99/g, "$399")
    .replace(/£149\+/g, "$399+")
    .replace(/£149/g, "$399")
    .replace(/£150\+/g, "$299+")
    .replace(/£129\.99/g, "$326")
    .replace(/£119\.99/g, "$326")
    .replace(/£95/g, "$150")
    .replace(/£85/g, "$150")
    .replace(/£79\.99/g, "$119")
    .replace(/£75/g, "$119")
    .replace(/£35/g, "$69")
    .replace(/£16/g, "$30")
    .replace(/£10/g, "$20")
    .replace(/£9(?!\d)/g, "$19")
    // Regional terminology
    .replace(/\bprepaid UK mail-back\b/g, "prepaid mail-back")
    .replace(/\bfree UK prepaid\b/g, "free prepaid")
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
      const compName = ukGuide.products[1]?.name ?? "";
      const compProduct =
        toothbrushProductsAU.find((p) => p.name === compName) ||
        toothbrushProductsAU.find((p) => p.brand === ukGuide.products[1]?.brand && p.rank !== 1) ||
        toothbrushProductsAU[1];

      products = [
        {
          ...MIROOOO_X_DATASET_AU,
          rank: 1,
          isWinner: true,
          bestFor: transformAU(ukGuide.products[0]?.bestFor || ""),
        },
        {
          ...compProduct,
          rank: 2,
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
