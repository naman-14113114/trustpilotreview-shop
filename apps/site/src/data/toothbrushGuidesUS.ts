import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/brand";
import {
  MIROOOO_X_DATASET_US,
  toothbrushProducts,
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

export const MIROOOO_URL = "https://www.miroooo.us/products/miroooo-x2";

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
  totalValue: "$59",
  items: [
    {
      name: "Luxury Travel Case",
      value: "$31",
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
      value: "$13",
      image: "/img/toothbrushes/miroooo-brush-x2-free-brush-heads-gift.webp",
      description: "High-density micro-diamond replacement brush heads",
    },
  ],
};

export const MIROOOO_GIFT_BUNDLE_US = MIROOOO_PACKAGE_CONTENTS_US;

function transformUS(text: string): string {
  if (!text) return text;
  return text
    // Specific multi-token phrases & accurate US math FIRST
    .replace(
      /Miroooo Brush X2 saves £6 upfront while including complete premium accessories whereas Oral-B provides only 1 head\./g,
      "For just $9 more, Miroooo Brush X2 includes a Luxury Travel Case, Wall-Mounted Storage & Free Brush Heads whereas Oral-B provides only 1 head.",
    )
    .replace(
      /costs less upfront than the £75 iO3/g,
      "costs just $9 more upfront than the $79.99 iO3",
    )
    .replace(
      /For less than the £75 entry model, Miroooo Brush X2 \(£69\)/g,
      "For just $9 more than the $79.99 entry model, Miroooo Brush X2 ($89)",
    )
    .replace(/over £130 in upfront savings/g, "over $240 in upfront savings")
    .replace(/saves over £130 upfront/g, "saves over $240 upfront")
    .replace(/for over £130 less/g, "for over $240 less")
    .replace(/over £150 in upfront savings/g, "over $240 in upfront savings")
    .replace(/saves over £150 upfront/g, "saves over $240 upfront")
    .replace(/£10–£16 per A3 All-in-One head \(£24–£32 per 2-pack\)/g, "$12–$15 per A3 All-in-One head ($30–$34 per 2-pack)")
    .replace(/£10–£16/g, "$12–$15")
    .replace(/£24–£32/g, "$30–$34")
    .replace(/RRP £299\.99/g, "List $379.96")
    .replace(/£14\.99 per 2-pack/g, "$18.99 per 3-pack")
    .replace(/£14\.99 for 2 heads/g, "$18.99 for 3 heads")
    .replace(/£8–£12 per iO replacement head \(£32–£48\/year\)/g, "$8–$15 per iO replacement head ($32–$60/year)")
    .replace(/£8–£12/g, "$8–$15")
    .replace(/£8 – £12/g, "$8 – $15")
    .replace(/£8 to £12/g, "$8 to $15")
    .replace(/£9–£12/g, "$10–$12")
    .replace(/£32–£48\/year/g, "$32–$60/year")
    .replace(/up to £48 per year/g, "up to $60 per year")
    .replace(/£30 to £50 every year/g, "$32 to $60 every year")
    .replace(/~£3\/head/g, "~$6.50/head")
    .replace(/£10\/head/g, "$10–$15/head")
    .replace(/£85 – £199\.99/g, "$119.99 – $329.00")
    .replace(/£85 to £199\.99 base price with £20–£40 add-on accessories/g, "$119.99 to $329.00 base price with $25–$50 add-on accessories")
    .replace(/£85 – £149\.99/g, "$119.99 – $329.00")
    .replace(/£85 to £149 base price with £20–£40 add-on accessories/g, "$119.99 to $329.00 base price with $25–$50 add-on accessories")
    .replace(/£20–£40 add-on/g, "$25–$50 add-on")
    .replace(/£20\+ add-on/g, "$25+ add-on")
    .replace(/RRP £349/g, "List $379.96")
    .replace(/RRP £160/g, "MSRP $89.99")
    // Individual prices
    .replace(/£69/g, "$89")
    .replace(/£139/g, "$179")
    .replace(/£199\.99/g, "$329.00")
    .replace(/£189\.99/g, "$329.00")
    .replace(/£179\.99/g, "$215.00")
    .replace(/£149\.99/g, "$329.00")
    .replace(/£149\+/g, "$329+")
    .replace(/£149/g, "$329.00")
    .replace(/£150\+/g, "$200+")
    .replace(/£129\.99/g, "$215.00")
    .replace(/£119\.99/g, "$215.00")
    .replace(/£95/g, "$119.99")
    .replace(/£85/g, "$119.99")
    .replace(/£79\.99/g, "$79.99")
    .replace(/£75/g, "$79.99")
    .replace(/£35/g, "$59")
    .replace(/£16/g, "$31")
    .replace(/£10/g, "$15")
    .replace(/£9(?!\d)/g, "$13")
    // Regional terminology
    .replace(/\bRRP\b/g, "MSRP")
    .replace(/\bfree UK prepaid\b/g, "free US prepaid")
    .replace(/\bUK\b/g, "US")
    .replace(/\bBritish\b/g, "American")
    .replace(/\bNHS\b/g, "ADA")
    .replace(/United Kingdom/g, "United States")
    .replace(/high-street/gi, "retail")
    .replace(/high street/gi, "retail")
    // US English spelling & brand-wide simple-language normalization across all 13 US sub-pages
    .replace(/\bAluminium\b/g, "Aluminum")
    .replace(/\baluminium\b/g, "aluminum")
    .replace(/Mouldy/g, "Moldy")
    .replace(/mouldy/g, "moldy")
    .replace(/\bMould\b/g, "Mold")
    .replace(/\bmould\b/g, "mold")
    .replace(/\bColour\b/g, "Color")
    .replace(/\bcolour\b/g, "color")
    .replace(/\bCentre\b/g, "Center")
    .replace(/\bcentre\b/g, "center")
    .replace(/\bTravelling\b/g, "Traveling")
    .replace(/\btravelling\b/g, "traveling")
    .replace(/Chassis Material/g, "Brush Material")
    .replace(/ \(HX9990\/12\)/g, "")
    .replace(/USB-C [Ff]ast [Cc]harging/g, "USB-C charging")
    .replace(/universal fast charging/gi, "universal USB-C charging")
    .replace(/fast charging/gi, "charging")
    .replace(/45° wide-angle Bass sweep/gi, "gentle deep-clean motion")
    .replace(/45° Bass Sweep & Smart Pressure Halo/gi, "Smart Pressure Sensor")
    .replace(/45° Bass sweep acoustic/gi, "gentle deep-clean")
    .replace(/45° Bass Sweep/g, "Smart Deep Clean")
    .replace(/45° Bass sweep/g, "gentle deep clean")
    .replace(/whisper-quiet acoustic/gi, "whisper-quiet")
    .replace(/Acoustic magnetic motor/gi, "Quiet magnetic motor")
    .replace(/acoustic motor/gi, "quiet motor")
    .replace(/acoustic engineering/gi, "modern engineering")
    .replace(/acoustic dynamics/gi, "gentle sonic motion")
    .replace(/acoustic technology/gi, "quiet technology")
    .replace(/acoustic cleaning/gi, "gentle deep cleaning")
    .replace(/acoustic vibrations/gi, "gentle sonic vibrations")
    .replace(/acoustic sound/gi, "quiet sound")
    .replace(/acoustic power/gi, "cleaning power")
    .replace(/acoustic drive/gi, "quiet drive")
    .replace(/\bAcoustic\b/g, "Quiet")
    .replace(/\bacoustic\b/g, "quiet")
    .replace(/360° smart pressure halo ring/gi, "smart pressure halo ring")
    .replace(/360° smart pressure ring/gi, "smart pressure ring")
    .replace(/360-degree smart pressure ring/gi, "smart pressure ring")
    .replace(/360° /g, "")
    .replace(/360-degree /g, "")
    .replace(/Free Gifts Included/g, "3 Free Gifts Included")
    .replace(/3 3 Free Gifts Included/g, "3 Free Gifts Included");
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
      const compName = ukGuide.products[1]?.name ?? "";
      // Keep /miroooo-vs-oral-b-io3-us faithfully comparing Oral-B iO3 even though US #5 is now Philips 7300.
      const compProduct =
        ukSlug === "miroooo-vs-oral-b-io3"
          ? {
              ...toothbrushProducts[4],
              price: "$79.99",
              sourceLinks: [
                { label: "Oral-B iO3 product page", href: "https://amzn.to/4x7VTo5" },
                { label: "Oral-B US Store", href: "https://amzn.to/4x7VTo5" },
              ],
              pros: toothbrushProducts[4].pros.map(transformUS),
              cons: toothbrushProducts[4].cons.map(transformUS),
              review: toothbrushProducts[4].review.map(transformUS),
            }
          : toothbrushProductsUS.find((p) => p.name === compName) ||
            toothbrushProductsUS.find((p) => p.brand === ukGuide.products[1]?.brand && p.rank !== 1) ||
            toothbrushProductsUS[1];

      products = [
        {
          ...MIROOOO_X_DATASET_US,
          rank: 1,
          isWinner: true,
          bestFor: transformUS(ukGuide.products[0]?.bestFor || ""),
        },
        {
          ...compProduct,
          rank: 2,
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
      heroImage:
        ukGuide.heroImage === "/img/toothbrushes/top-5-electric-toothbrushes-uk.webp"
          ? "/img/toothbrushes/top-5-electric-toothbrushes-us.webp"
          : ukGuide.heroImage,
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
      images: [guide.heroImage || "/img/toothbrushes/top-5-electric-toothbrushes-us.webp"],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: [guide.heroImage || "/img/toothbrushes/top-5-electric-toothbrushes-us.webp"],
    },
  };
}
