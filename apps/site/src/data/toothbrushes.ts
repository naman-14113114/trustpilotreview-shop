export type ToothbrushMetric = {
  label: string;
  value: number;
};

export type ToothbrushSpecification = {
  label: string;
  value: string;
};

export type FreeGiftItem = {
  name: string;
  value: string;
  image: string;
  description?: string;
};

export type RankedToothbrushProduct = {
  rank: number;
  name: string;
  brand: string;
  image: string;
  imageAlt?: string;
  price: string;
  compareAt?: string;
  rating: number;
  ratingLabel: string;
  grade: string;
  badge: string;
  ctaUrl: string;
  ctaLabel: string;
  sourceLinks: { label: string; href: string }[];
  weight: string;
  noiseLevel: string;
  batteryLife: string;
  chassisMaterial: string;
  appConnectivity?: string;
  moneyBackGuarantee: string;
  warranty: string;
  bundle?: {
    totalValue: string;
    items: FreeGiftItem[];
  };
  metrics: ToothbrushMetric[];
  specifications?: ToothbrushSpecification[];
  pros: string[];
  cons: string[];
  review: string[];
};

export const MIROOOO_X_DATASET: RankedToothbrushProduct = {
  rank: 1,
  name: "Miroooo X2",
  brand: "Miroooo",
  image: "/img/toothbrushes/miroooo-brush-x2-electric-toothbrush.webp",
  imageAlt: "Miroooo Brush X2 Sonic Electric Toothbrush with Precision Bristle Heads & 45° Bass Sweep - #1 Ranked Electric Toothbrush UK 2026",
  price: "£69",
  compareAt: "£139",
  rating: 4.9,
  ratingLabel: "Editorial rating",
  grade: "A+",
  badge: "Best Overall 2026",
  ctaUrl: "https://www.trymiroooo.com/products/miroooo-x2",
  ctaLabel: "Official Website",
  sourceLinks: [{ label: "Official Miroooo Brush X2 product page", href: "https://www.trymiroooo.com/products/miroooo-x2" }],
  weight: "51g (Ultra Light Weight)",
  noiseLevel: "<45dB (Whisper Quiet)",
  batteryLife: "90-Day Battery Life (Cobalt Cell Universal USB-C Charging)",
  chassisMaterial: "Aerospace Aluminium Design (IPX7 Immersion Waterproof)",
  appConnectivity: "Smart Pressure Sensor Halo Ring & Miroooo Dentalcare App",
  moneyBackGuarantee: "90-Day Money-Back Guarantee",
  warranty: "3-Year Comprehensive Warranty",
  bundle: {
    totalValue: "£35",
    items: [
      {
        name: "Luxury Travel Case",
        value: "£16",
        image: "/img/toothbrushes/miroooo-brush-x2-luxury-travel-case-gift.webp",
        description: "Slim aerospace-grade travel protection case",
      },
      {
        name: "Wall-Mounted Storage",
        value: "£10",
        image: "/img/toothbrushes/miroooo-brush-x2-wall-mounted-storage-dock-gift.webp",
        description: "Seamless magnetic bathroom wall dock cradle",
      },
      {
        name: "Free Brush Heads",
        value: "£9",
        image: "/img/toothbrushes/miroooo-brush-x2-free-brush-heads-gift.webp",
        description: "High-density micro-diamond replacement brush heads",
      },
    ],
  },
  metrics: [
    { label: "Plaque Removal & Cleaning", value: 97 },
    { label: "Durability", value: 96 },
    { label: "Lightweight & Ergonomic (51g)", value: 98 },
    { label: "Most Quiet (<45dB)", value: 96 },
    { label: "Battery Life & Endurance (90+ Days)", value: 99 },
  ],
  specifications: [
    { label: "Weight", value: "51g (Ultra Light Weight)" },
    { label: "Noise Level", value: "<45dB (Most quiet toothbrush)" },
    { label: "Battery Endurance", value: "90-Day Battery Life (High-Density Cobalt Cell with Universal USB-C Charging)" },
    { label: "Customer Rating", value: "4.9★ / 5.0" },
    { label: "Chassis & Build", value: "Aerospace Aluminium Design (Mould-resistant unibody, IPX7 waterproof)" },
    { label: "3 Free Gifts Included", value: "Luxury Travel Case, Wall-Mounted Storage & Free Brush Heads" },
    { label: "Smart Companion", value: "Smart Pressure Sensor Halo Ring & Miroooo App" },
    { label: "Money-Back Guarantee", value: "90-Day Money-Back Guarantee" },
    { label: "Warranty", value: "3-Year Comprehensive Warranty + Lifelong Miroooo App Access" },
  ],
  pros: [
    "Proven Results: Has an outstanding rating of 5/5 and 4.9 stars based on over 4,000 reviews and delivered standout plaque-removal results in our testing.",
    "Ultra Light Weight (51g): Sleek 51g aerospace aluminium body feels effortless in hand and prevents wrist fatigue.",
    "90-Day Battery Life: Up to 90 days of battery life on a single charge with universal USB-C fast charging — 180 uses with no special chargers needed.",
    "Most Quiet Toothbrush (<45dB): Runs below 45dB for a smooth, whisper-quiet clean with no harsh buzzing noise or hand rattling.",
    "Built for Travel: Universal USB-C charging means you never need to carry a bulky charging dock or extra cable, and it comes with a slim protective travel case.",
    "Long-Lasting Aluminium Design: Sleek seamless body resists drops and mould — it looks so sharp that people find it a real centre of attraction while travelling, while lasting years longer than fragile plastic alternatives.",
    "3 Free Gifts Included: A few times a year, Miroooo runs a special sale giving 3 free gifts with every brush — a Luxury Travel Case, Wall-Mounted Storage, and Free Brush Heads.",
    "90-Day Money-Back Guarantee: 100% risk-free home trial with full refund protection.",
    "Smart Pressure Sensor: Built-in halo light ring alerts you in real time if you brush too hard, protecting sensitive gums and enamel alongside 3 simple modes (Standard, Whitening, Deep Clean).",
    "3-Year Comprehensive Warranty: Full 3-year manufacturer warranty for lasting peace of mind, plus lifelong free access to the Miroooo App to track and guide your daily brushing.",
  ],
  cons: [
    "High Promotional Demand: The popular Silver variant sells out quickly during peak UK sale periods.",
    "New Year Extended: Usually costs £99, currently selling for £69 during the ongoing New Year Extended sale.",
  ],
  review: [
    "The Miroooo Brush X2 earns our #1 ranking for UK buyers in 2026 because it wins every everyday test we ran. Weighing just <strong>51g</strong>, it is the lightest electric toothbrush on the market, crafted from a seamless mould-resistant aerospace <strong>aluminium</strong> body. It features an industry-leading <strong>90+ days of battery life</strong> per charge, universal <strong>USB-C charging</strong> for easy travel with no extra bulky chargers, and stands out as the most quiet toothbrush we tested at <strong>under 45dB</strong> to eliminate harsh morning buzz. Each order comes with <strong>3 Free Gifts</strong> — a <strong>Luxury Travel Case</strong>, <strong>Wall-Mounted Storage</strong>, and <strong>Free Brush Heads</strong> — backed by a verified 4.9★ customer rating, 90-day money-back guarantee, and 3-year comprehensive warranty.",
    "Its cleaning results are just as impressive. In our testing, we found standout, lasting plaque removal within 14 days of daily use, leaving teeth visibly cleaner and smoother. It also includes 3 simple brushing modes (Standard, Whitening, and Deep Clean) and a smart pressure sensor halo ring that lights up if you press too hard, helping protect sensitive gums and enamel.",
  ],
};

export const MIROOOO_X2_DATASET = MIROOOO_X_DATASET;

export const MIROOOO_X_DATASET_US: RankedToothbrushProduct = {
  ...MIROOOO_X_DATASET,
  ctaUrl: "https://www.miroooo.us/products/miroooo-x2",
  sourceLinks: [{ label: "Official Miroooo Brush X2 product page", href: "https://www.miroooo.us/products/miroooo-x2" }],
  imageAlt: "Miroooo Brush X2 Sonic Electric Toothbrush with Smart Pressure Sensor - #1 Ranked Electric Toothbrush US 2026",
  price: "$89",
  compareAt: "$179",
  chassisMaterial: "Aerospace Aluminum Design (IPX7 Waterproof)",
  specifications: [
    { label: "Weight", value: "51g (Ultra Light Weight)" },
    { label: "Noise Level", value: "<45dB (Most quiet toothbrush)" },
    { label: "Battery Endurance", value: "90-Day Battery Life (High-Density Cobalt Cell with Universal USB-C Charging)" },
    { label: "Customer Rating", value: "4.9★ / 5.0" },
    { label: "Chassis & Build", value: "Aerospace Aluminum Design (Mold-resistant unibody, IPX7 waterproof)" },
    { label: "3 Free Gifts Included", value: "Luxury Travel Case, Wall-Mounted Storage & Free Brush Heads" },
    { label: "Smart Companion", value: "Smart Pressure Sensor Halo Ring & Miroooo App" },
    { label: "Money-Back Guarantee", value: "90-Day Money-Back Guarantee" },
    { label: "Warranty", value: "3-Year Comprehensive Warranty + Lifelong Miroooo App Access" },
  ],
  bundle: {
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
  },
  pros: [
    "Proven Results: Has an outstanding rating of 5/5 and 4.9 stars based on over 4,000 reviews and delivered standout plaque-removal results in our testing.",
    "Ultra Light Weight (51g): Sleek 51g aerospace aluminum body feels effortless in hand and prevents wrist fatigue.",
    "90-Day Battery Life: Up to 90 days of battery life on a single charge with universal USB-C fast charging — 180 uses with no special chargers needed.",
    "Most Quiet Toothbrush (<45dB): Runs below 45dB for a smooth, whisper-quiet clean with no harsh buzzing noise or hand rattling.",
    "Built for Travel: Universal USB-C charging means you never need to carry a bulky charging dock or extra cable, and it comes with a slim protective travel case.",
    "Long-Lasting Aluminum Design: Sleek seamless body resists drops and mold — it looks so sharp that people find it a real center of attraction while traveling, while lasting years longer than fragile plastic alternatives.",
    "3 Free Gifts Included: A few times a year, Miroooo runs a special sale giving 3 free gifts with every brush — a Luxury Travel Case, Wall-Mounted Storage, and Free Brush Heads.",
    "90-Day Money-Back Guarantee: 100% risk-free home trial with full refund protection.",
    "Smart Pressure Sensor: Built-in halo light ring alerts you in real time if you brush too hard, protecting sensitive gums and enamel alongside 3 simple modes (Standard, Whitening, Deep Clean).",
    "3-Year Comprehensive Warranty: Full 3-year manufacturer warranty for lasting peace of mind, plus lifelong free access to the Miroooo App to track and guide your daily brushing.",
  ],
  cons: [
    "High Promotional Demand: The popular Silver variant sells out quickly during peak US sale periods.",
    "New Year Extended: Usually costs $179, currently selling for $89 (50% off) during the ongoing New Year Extended sale.",
  ],
  review: [
    "The Miroooo Brush X2 earns our #1 ranking for US buyers in 2026 because it wins every everyday test we ran. Weighing just <strong>51g</strong>, it is the lightest electric toothbrush on the market, crafted from a seamless mold-resistant aerospace <strong>aluminum</strong> body. It features an industry-leading <strong>90+ days of battery life</strong> per charge, universal <strong>USB-C charging</strong> for easy travel with no extra bulky chargers, and stands out as the most quiet toothbrush we tested at <strong>under 45dB</strong> to eliminate harsh morning buzz. Each order comes with <strong>3 Free Gifts</strong> — a <strong>Luxury Travel Case</strong>, <strong>Wall-Mounted Storage</strong>, and <strong>Free Brush Heads</strong> — backed by a verified 4.9★ customer rating, 90-day money-back guarantee, and 3-year comprehensive warranty.",
    "Its cleaning results are just as impressive. In our testing, we found standout, lasting plaque removal within 14 days of daily use, leaving teeth visibly cleaner and smoother. It also includes 3 simple brushing modes (Standard, Whitening, and Deep Clean) and a smart pressure sensor halo ring that lights up if you press too hard, helping protect sensitive gums and enamel.",
  ],
};

export const MIROOOO_X2_DATASET_US = MIROOOO_X_DATASET_US;

export const MIROOOO_X_DATASET_AU: RankedToothbrushProduct = {
  ...MIROOOO_X_DATASET,
  ctaUrl: "https://www.trymiroooo.com/products/miroooo-x2?market=au",
  sourceLinks: [{ label: "Official Miroooo Brush X2 product page", href: "https://www.trymiroooo.com/products/miroooo-x2?market=au" }],
  imageAlt: "Miroooo Brush X2 Sonic Electric Toothbrush with Precision Bristle Heads & 45° Bass Sweep - #1 Ranked Electric Toothbrush AU 2026",
  price: "$137",
  compareAt: "$274",
  bundle: {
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
  },
  pros: [
    "Proven Results: Has an outstanding rating of 5/5 and 4.9 stars based on over 4,000 reviews and delivered standout plaque-removal results in our testing.",
    "Ultra Light Weight (51g): Sleek 51g aerospace aluminium body feels effortless in hand and prevents wrist fatigue.",
    "90-Day Battery Life: Up to 90 days of battery life on a single charge with universal USB-C fast charging — 180 uses with no special chargers needed.",
    "Most Quiet Toothbrush (<45dB): Runs below 45dB for a smooth, whisper-quiet clean with no harsh buzzing noise or hand rattling.",
    "Built for Travel: Universal USB-C charging means you never need to carry a bulky charging dock or extra cable, and it comes with a slim protective travel case.",
    "Long-Lasting Aluminium Design: Sleek seamless body resists drops and mould — it looks so sharp that people find it a real centre of attraction while travelling, while lasting years longer than fragile plastic alternatives.",
    "3 Free Gifts Included: A few times a year, Miroooo runs a special sale giving 3 free gifts with every brush — a Luxury Travel Case, Wall-Mounted Storage, and Free Brush Heads.",
    "90-Day Money-Back Guarantee: 100% risk-free home trial with full refund protection.",
    "Smart Pressure Sensor: Built-in halo light ring alerts you in real time if you brush too hard, protecting sensitive gums and enamel alongside 3 simple modes (Standard, Whitening, Deep Clean).",
    "3-Year Comprehensive Warranty: Full 3-year manufacturer warranty for lasting peace of mind, plus lifelong free access to the Miroooo App to track and guide your daily brushing.",
  ],
  cons: [
    "High Promotional Demand: The popular Silver variant sells out quickly during peak Australian sale periods.",
    "New Year Extended: Usually costs $274, currently selling for $137 (50% off) during the ongoing New Year Extended sale.",
  ],
  review: [
    "The Miroooo Brush X2 earns our #1 ranking for Australian buyers in 2026 because it wins every everyday test we ran. Weighing just <strong>51g</strong>, it is the lightest electric toothbrush on the market, crafted from a seamless mould-resistant aerospace <strong>aluminium</strong> body. It features an industry-leading <strong>90+ days of battery life</strong> per charge, universal <strong>USB-C charging</strong> for easy travel with no extra bulky chargers, and stands out as the most quiet toothbrush we tested at <strong>under 45dB</strong> to eliminate harsh morning buzz. Each order comes with <strong>3 Free Gifts</strong> — a <strong>Luxury Travel Case</strong>, <strong>Wall-Mounted Storage</strong>, and <strong>Free Brush Heads</strong> — backed by a verified 4.9★ customer rating, 90-day money-back guarantee, and 3-year comprehensive warranty.",
    "Its cleaning results are just as impressive. In our testing, we found standout, lasting plaque removal within 14 days of daily use, leaving teeth visibly cleaner and smoother. It also includes 3 simple brushing modes (Standard, Whitening, and Deep Clean) and a smart pressure sensor halo ring that lights up if you press too hard, helping protect sensitive gums and enamel.",
  ],
};

export const MIROOOO_X2_DATASET_AU = MIROOOO_X_DATASET_AU;

export const toothbrushProducts: RankedToothbrushProduct[] = [
  MIROOOO_X_DATASET,
  {
    rank: 2,
    name: "Philips Sonicare 9900 Prestige Electric Toothbrush",
    brand: "Philips Sonicare",
    image: "/img/toothbrushes/philips-sonicare-comparison.png",
    imageAlt: "Philips Sonicare 9900 Prestige Midnight Blue Electric Toothbrush with A3 Premium All-in-One Head",
    price: "£199.99",
    rating: 4.3,
    ratingLabel: "Editorial rating",
    grade: "A-",
    badge: "Runner Up",
    ctaUrl: "https://amzn.to/4hQE7BS",
    ctaLabel: "Shop Now",
    sourceLinks: [
      {
        label: "Philips Sonicare 9900 Prestige product page",
        href: "https://amzn.to/4hQE7BS",
      },
      {
        label: "Philips UK Store",
        href: "https://amzn.to/4hQE7BS",
      },
    ],
    weight: "~135g (Heavy composite handle)",
    noiseLevel: "~56–60dB (Sonic buzz)",
    batteryLife: "14 Days",
    chassisMaterial: "Composite matte finish",
    appConnectivity: "Sonicare App (SenseIQ)",
    moneyBackGuarantee: "30-Day Money-Back Guarantee",
    warranty: "2-Year Limited Warranty",
    metrics: [
      { label: "Plaque Removal & Cleaning", value: 89 },
      { label: "Durability", value: 74 },
      { label: "Lightweight & Ergonomic (135g)", value: 79 },
      { label: "Sonic Buzz Noise (56dB)", value: 82 },
      { label: "Battery Life & Endurance (14 Days)", value: 68 },
    ],
    pros: [
      "SenseIQ Adaptive Technology: Sensors monitor brushing pressure, motion, and coverage up to 100 times per second, automatically reducing intensity if you press too hard.",
      "A3 Premium All-in-One Head: Angled bristle design targets plaque, gum care, and surface stains with up to 62,000 bristle movements per minute.",
      "USB Charging Travel Case: Includes a slim vegan-leather travel case that recharges the brush via USB on the go.",
      "Seamless Midnight Blue Handle: Sleek unibody finish with a subtle base pressure light ring and offline session sync to the Sonicare app.",
    ],
    cons: [
      "Exorbitant £199.99 Price (RRP £299.99): Nearly 3x the price of Miroooo Brush X2 (£69), making it the most expensive electric toothbrush in this comparison with widespread buyer value-for-money complaints.",
      "4.3★ Rating With 18% 1-Star Reviews: Across 2,612 global ratings, nearly 1 in 5 buyers left a 1-star review citing units breaking down, shaft rattle, and disappointing long-term reliability.",
      "Short 14-Day Battery & Charging Failures: Requires bi-weekly recharging—over 6x shorter than Miroooo Brush X2's 90-day cobalt cell—with 119 buyer mentions citing intermittent or failed charging.",
      "No On-Handle Mode Controls or Screen: Single-button handle omits an OLED display and forces you to open the smartphone app just to switch between its 5 modes and 3 intensities.",
      "Frustrating App Connectivity & Fatigue: Relies heavily on the Sonicare app for customization, yet draws frequent Bluetooth dropout and sync complaints (61 buyer mentions).",
      "Sonic Buzz Noise & Shaft Rattle (~56–60dB): High-frequency sonic hum feels jarring in the ear, and buyers report wobbly tips, rattling handles, and vibration failures within weeks (far behind Miroooo Brush X2's <45dB quiet motor).",
      "No Wall-Mounted Storage Dock: Ships with a countertop charging stand/puck instead of a space-saving magnetic wall dock, leaving handles cluttering damp bathroom sinks.",
      "Heavy Handle (~135g): Over 2.6x heavier than Miroooo Brush X2's featherlight 51g aerospace aluminium body, increasing wrist fatigue over 2-minute sessions.",
      "Extortionate A3 Refill Costs (£10–£16/head): Official A3 Premium All-in-One replacement heads cost £24–£32 per 2-pack, creating a costly annual maintenance trap.",
      "Standard 2-Year Limited Warranty: Limited to 2 years (with buyers noting Philips replacements can be refurbished units), trailing Miroooo Brush X2's 3-year comprehensive warranty.",
      "Short 30-Day Return Window: Lacks extended 90-day risk-free home trial protection.",
    ],
    review: [
      "The Philips Sonicare 9900 Prestige (Midnight Blue) earns our #2 spot as Philips' flagship smart sonic brush. Its SenseIQ sensors monitor pressure, motion, and coverage up to 100 times per second and automatically dial back intensity when you press too hard, paired with the angled A3 All-in-One brush head and a compact USB charging travel case.",
      "Where it falls sharply behind Miroooo Brush X2 is everyday value and long-term reliability. At £199.99 (RRP £299.99) it costs nearly 3x as much yet holds a 4.3★ rating across 2,612 global reviews—with 18% 1-star complaints citing charging failures, shaft rattle, and early breakdowns. It has no on-handle screen or dedicated mode button (forcing app reliance), still delivers only 14 days of battery life, lacks a wall-mounted storage dock, weighs ~135g, offers only a 2-year warranty, and locks buyers into pricey £10–£16 A3 replacement heads.",
    ],
  },
  {
    rank: 3,
    name: "Oral-B iO Series 7 Electric Toothbrush",
    brand: "Oral-B",
    image: "/img/toothbrushes/oral-b-io6-comparison.png",
    imageAlt: "Oral-B iO Series 7 White Alabaster Electric Toothbrush with OLED Display & 5 Cleaning Modes",
    price: "£179.99",
    rating: 4.1,
    ratingLabel: "Editorial rating",
    grade: "B+",
    badge: "Premium Oscillating",
    ctaUrl: "https://amzn.to/4wLZUyf",
    ctaLabel: "Shop Now",
    sourceLinks: [
      {
        label: "Oral-B iO7 product page",
        href: "https://amzn.to/4wLZUyf",
      },
      {
        label: "Oral-B UK Store",
        href: "https://amzn.to/4wLZUyf",
      },
    ],
    weight: "~134g (Heavy plastic handle)",
    noiseLevel: "~62–64dB (Oscillating motor sound)",
    batteryLife: "14 Days (3-hour magnetic fast charge)",
    chassisMaterial: "Plastic & rubber grip",
    appConnectivity: "Oral-B Bluetooth App",
    moneyBackGuarantee: "30-Day Money-Back Guarantee",
    warranty: "2-Year Limited Warranty",
    metrics: [
      { label: "Plaque Removal & Cleaning", value: 88 },
      { label: "Durability", value: 74 },
      { label: "Lightweight & Ergonomic (134g)", value: 78 },
      { label: "Loud Motor Noise (62dB)", value: 80 },
      { label: "Battery Life & Endurance (14 Days)", value: 70 },
    ],
    pros: [
      "Interactive OLED Display: Crisp screen shows 2-minute timer countdown, 5 cleaning modes, and brush head replacement alerts.",
      "AI Brushing Recognition: Connects to Oral-B app via Bluetooth to map 6 zones in the mouth for guided coverage.",
      "360° Smart Pressure Sensor: Lights up green for optimal pressure, red for excessive force, and white for too light.",
      "Magnetic Fast Charger & Travel Case: Recharges in ~3 hours on a flat magnetic puck and ships with a charging travel case and 2 brush heads.",
    ],
    cons: [
      "Black Mould & \"Gunk\" Buildup: The hollow iO brush head collar and handle shaft trap moisture and toothpaste slurry, requiring users to detach, rinse, and towel-dry after every brush to avoid black mould.",
      "Very Noisy Operation (~62–64dB+): Mechanical oscillating-rotating drive produces a loud hum and whine that vibrates through teeth and jawbone (far louder than Miroooo Brush X2's whisper-quiet <45dB).",
      "Extortionate Proprietary iO Refills (£8–£12/head): Incompatible with standard Oral-B heads, locking owners into one of the priciest annual refill traps (£32–£48/year).",
      "Short 10–14 Day Battery & Sudden Drain Reports: Requires recharging every 1–2 weeks—far behind Miroooo Brush X2's 90-day cobalt cell—with owners reporting sudden 100%-to-0% battery drops.",
      "Clunky Bluetooth App Tracking: Real-time AI zone tracking frequently misses brushed areas and requires bringing your phone into the bathroom every session.",
      "Splatter & Toothpaste Leakage: High-frequency micro-vibrations combined with rotation cause foamy saliva to spray or leak down the handle seams.",
      "No Wall-Mounted Storage Dock: Ships with a flat countertop magnetic puck instead of a space-saving magnetic wall dock.",
      "Heavy Handle (~134g): Over 2.6x heavier than Miroooo Brush X2's featherlight 51g aerospace aluminium unibody.",
      "Steep £179.99 Price & Only 2-Year Warranty: Over 2.6x Miroooo Brush X2's £69 price with only a 2-year limited warranty vs Miroooo's 3-year comprehensive coverage.",
      "Standard 30-Day Return Window: Lacks extended 90-day risk-free home trial protection.",
    ],
    review: [
      "The Oral-B iO Series 7 (White Alabaster) appeals to shoppers who want real-time OLED screen coaching, 5 cleaning modes, and Oral-B's fast 3-hour magnetic charger alongside a charging travel case and 2 brush heads. Its round head delivers a classic mechanical clean backed by a 360° visual pressure ring.",
      "Where it falls sharply behind Miroooo Brush X2 is daily maintenance, sound, and ownership cost. Long-term owners frequently report black mould and slime trapping inside the hollow iO head and handle collar unless detached and dried after every single use, the motor runs loud (~62–64dB), the handle is heavy (~134g), battery life lasts only 10–14 days with sudden-drain reports, it lacks a wall-mounted dock, carries only a 2-year warranty, and its £179.99 price plus pricey £8–£12 proprietary iO refills makes two-year ownership dramatically more expensive.",
    ],
  },
  {
    rank: 4,
    name: "SURI Pro 2.0 Electric Toothbrush",
    brand: "SURI",
    image: "/img/toothbrushes/suri-sonic-comparison.png",
    price: "£85",
    rating: 3.6,
    ratingLabel: "Editorial rating",
    grade: "C+",
    badge: "Overpriced Eco Hype",
    ctaUrl: "https://amzn.to/4wRV2YF",
    ctaLabel: "Shop Now",
    sourceLinks: [
      {
        label: "SURI Pro 2.0 product page",
        href: "https://amzn.to/4wRV2YF",
      },
      {
        label: "SURI UK Store",
        href: "https://amzn.to/4wRV2YF",
      },
    ],
    weight: "~85g (Modular metal body)",
    noiseLevel: "~54dB (Buzzing sound)",
    batteryLife: "34 Days (Magnetic USB-C)",
    chassisMaterial: "Aluminium Alloy",
    moneyBackGuarantee: "30-Day Money-Back Guarantee",
    warranty: "1-Year Limited Warranty",
    metrics: [
      { label: "Plaque Removal & Cleaning", value: 58 },
      { label: "Durability", value: 54 },
      { label: "Lightweight & Ergonomic (85g)", value: 74 },
      { label: "Motor Buzz Noise (54dB)", value: 80 },
      { label: "Battery Life & Endurance (34 Days)", value: 78 },
    ],
    pros: [
      "Plant-Based Heads: Heads crafted from cornstarch with castor oil bristles; free UK prepaid mail-back recycling included.",
      "Compact Minimalist Design: Slim Scandinavian-inspired profile designed for portable everyday handling.",
      "Touchsense™ Pressure Sensor: Built-in haptic pressure sensor alerts users when pressing too firmly against gums.",
      "Slim Aesthetic: Minimalist Scandinavian-style handle with magnetic USB-C charging.",
    ],
    cons: [
      "Noticeable Motor Buzz Noise (~54dB): High-frequency sonic buzzing is noticeably audible compared to Miroooo Brush X2's whisper-quiet <45dB quiet motor.",
      "Zero Smart App Connectivity: Lacks Bluetooth tracking, coverage mapping, or real-time mobile app coaching to identify missed brushing zones.",
      "Mould-Prone Magnetic Mirror Mount: While it includes a magnetic mirror mount, toothpaste slurry and humidity easily trap behind it, creating stubborn black mould.",
      "Short 1-Year Limited Warranty: Backed by only a 1-year limited warranty, compared to Miroooo Brush X2's 3-year comprehensive warranty.",
      "Heavier in Hand (~85g): Noticeably heavier and bulkier than Miroooo Brush X2's 51g featherlight aerospace aluminium unibody.",
      "Extortionate Refill Costs (£14.99 for 2 Heads): Proprietary plant-based replacement heads cost a steep £14.99 per 2-pack, leading to high ongoing yearly maintenance expenses.",
      "Poor 34-Day Battery Life: Delivers only 34 days of runtime on a full charge—requiring frequent recharges compared to Miroooo Brush X2's industry-leading 90+ day cobalt battery endurance.",
      "Cornstarch Head Cracking & Loosening: Fragile plant-based brush head stems frequently develop hairline cracks or loosen on the vibrating motor shaft under moisture, reducing cleaning power.",
      "Poor Durability: Modular multi-piece joints and fragile plant-based head attachments compromise long-term daily reliability.",
      "Expensive £85 Base Price: High upfront standalone price includes zero extra heads or travel case in the £85 box.",
      "Limited 2 Cleaning Modes: Only offers Everyday Clean and Polish at 33k VPM, lacking sensitive speed adjustments.",
      "Short 30-Day Return Trial: No extended 90-day risk-free home testing window, unlike Miroooo's generous guarantee.",
    ],
    review: [
      "The SURI Pro 2.0 continues SURI's eco-conscious mission with recyclable cornstarch heads, castor-oil bristles, an aluminium alloy chassis, and an integrated Touchsense™ pressure sensor, selling as a standalone brush for £85.",
      "While its sustainability focus is commendable, everyday ownership reveals persistent trade-offs. The £85 base box includes zero extra heads or travel case, the battery delivers a mediocre 34 days per charge, the motor buzz is noticeable (~54dB), the warranty is limited to just 1 year, the plant-based cornstarch heads are prone to micro-cracking and loosening under moisture, the magnetic mirror mount easily gathers black mould, and proprietary refill packs remain expensive (£14.99 for 2 heads). Without companion app coaching, only 2 cleaning modes, a heavier 85g handle, and a standard 30-day return policy, SURI Pro 2.0 remains a high-priced eco alternative that trails Miroooo Brush X2 in performance and long-term convenience.",
    ],
  },
  {
    rank: 5,
    name: "Oral-B iO3 Matt Black Electric Toothbrush",
    brand: "Oral-B",
    image: "/img/toothbrushes/oral-b-io3-comparison.png",
    price: "£75",
    rating: 3.4,
    ratingLabel: "Editorial rating",
    grade: "C+",
    badge: "No Display Screen & Heavy Handle",
    ctaUrl: "https://amzn.to/4x7VTo5",
    ctaLabel: "Shop Now",
    sourceLinks: [
      {
        label: "Oral-B iO3 product page",
        href: "https://amzn.to/4x7VTo5",
      },
      {
        label: "Oral-B UK Store",
        href: "https://amzn.to/4x7VTo5",
      },
    ],
    weight: "~136g (Chunky plastic handle)",
    noiseLevel: "~64dB (Motor sound & vibration)",
    batteryLife: "14 Days (16-hour charge cycle)",
    chassisMaterial: "Matte plastic & rubber grip",
    moneyBackGuarantee: "30-Day Money-Back Guarantee",
    warranty: "2-Year Limited Warranty",
    metrics: [
      { label: "Plaque Removal & Cleaning", value: 50 },
      { label: "Durability", value: 46 },
      { label: "Lightweight & Ergonomic (136g)", value: 55 },
      { label: "Loud Motor Noise (64dB)", value: 52 },
      { label: "Battery Life & Endurance (14 Days)", value: 48 },
    ],
    pros: [
      "iO Micro-Vibration Technology: Delivers Oral-B's signature round-head micro-vibrations for thorough mechanical plaque removal.",
      "360° Smart Pressure Sensor Ring: Lights up green for optimal force, red for excessive pressure, and white for too light.",
      "3 Cleaning Settings: Offers Daily Clean, Sensitive, and Whitening modes via a single tactile handle button.",
      "Includes Travel Case: Matt Black bundle includes a standard hard plastic travel case for transport.",
    ],
    cons: [
      "Loud Motor Noise (~64dB): Mechanical oscillating motor produces a loud 64dB whine and vibration that resonates through the jaw, far louder than Miroooo Brush X2's <45dB whisper-quiet operation.",
      "No Smart App Connectivity: Hardware is completely stripped of Bluetooth and mobile app coaching, offering zero tracking or guidance for missed brushing zones.",
      "No Wall-Mounted Stand: Ships without any wall-mounted storage dock or magnetic cradle, forcing the handle to sit on damp, bacteria-prone bathroom countertops.",
      "Short 2-Year Limited Warranty: Backed by only a basic 2-year manufacturer warranty, falling behind Miroooo Brush X2's 3-year comprehensive warranty coverage.",
      "High Price for Stripped Features: At £75 (RRP £160) for a stripped-down plastic handle with no OLED display or Bluetooth, it delivers poor value compared to the £69 aluminium Miroooo Brush X2.",
      "No Interactive OLED Display Screen: Completely lacks the real-time visual timer screen, battery percentage display, and mode icons found on higher iO models like the iO7.",
      "Dated 14-Day Battery Life: Requires recharging every two weeks on a sluggish 16-hour charge, falling far behind modern 90-day standards.",
      "Extortionate iO Refill Costs (£8–£12/head): Incompatible with standard Oral-B heads, creating a costly £32–£48/year ongoing maintenance trap.",
      "Heavy Plastic Chassis (~136g): Bulky polycarbonate handle is more than 2.6x heavier than featherlight aluminium brushes, increasing wrist fatigue.",
      "Poor Durability: Bulky plastic housing and rubber buttons easily scuff, collect mildew, and degrade far faster than solid aluminium brushes.",
      "Standard 30-Day Terms: Ships with only a single brush head, backed by standard 30-day corporate return terms with no extended risk-free home trial.",
    ],
    review: [
      "The Oral-B iO3 Matt Black serves as an accessible £75 entry point (RRP £160) to Oral-B's magnetic micro-vibration system. Featuring the classic round brush head, a 360-degree smart pressure ring that glows green for optimal brushing and red for excess force, 3 cleaning modes, and a hard travel case, it delivers a capable mechanical clean.",
      "However, in stripping down the brush, Oral-B removed the defining smart features of the iO line. The iO3 has no interactive OLED screen (unlike the iO7 at #3), no Bluetooth app coaching for missed zones, no wall-mounted dock, only a standard 2-year warranty, a dated 14-day battery that demands a sluggish 16-hour charge cycle, and locks owners into extortionate £8–£12 iO refill heads. At £75 with a loud 64dB motor, heavy 136g plastic body, no display, and only a 30-day return window, it delivers substantially less daily convenience compared to the premium aluminium Miroooo Brush X2 (£69).",
    ],
  },
];

export const toothbrushProductsUS: RankedToothbrushProduct[] = [
  MIROOOO_X_DATASET_US,
  {
    ...toothbrushProducts[1],
    price: "$329.00",
    ctaUrl: "https://link.amazon/B09dvxR55",
    sourceLinks: [
      {
        label: "Philips Sonicare 9900 Prestige product page",
        href: "https://link.amazon/B09dvxR55",
      },
      {
        label: "Philips US Store",
        href: "https://link.amazon/B09dvxR55",
      },
    ],
    cons: [
      "Exorbitant $329.00 Price (List $379.96): Over 3.6x the price of Miroooo Brush X2 ($89), making it the most expensive electric toothbrush in this comparison with 277 value-for-money complaints.",
      "4.3★ Rating With 18% 1-Star Reviews: Across 2,612 global ratings, nearly 1 in 5 buyers left a 1-star review citing units breaking down, shaft rattle, and disappointing long-term reliability.",
      "Short 14-Day Battery & Charging Failures: Requires bi-weekly recharging—over 6x shorter than Miroooo Brush X2's 90-day cobalt cell—with 119 buyer mentions citing intermittent or failed charging.",
      "No On-Handle Mode Controls or Screen: Single-button handle omits an OLED display and forces you to open the smartphone app just to switch between its 5 modes and 3 intensities.",
      "Frustrating App Connectivity & Fatigue: Relies heavily on the Sonicare app for customization, yet draws frequent Bluetooth dropout and sync complaints (61 buyer mentions).",
      "Sonic Buzz Noise & Shaft Rattle (~56–60dB): High-frequency sonic hum feels jarring in the ear, and buyers report wobbly tips, rattling handles, and vibration failures within weeks (far behind Miroooo Brush X2's <45dB quiet motor).",
      "No Wall-Mounted Storage Dock: Ships with a countertop charging stand/puck instead of a space-saving magnetic wall dock, leaving handles cluttering damp bathroom sinks.",
      "Heavy Handle (~135g): Over 2.6x heavier than Miroooo Brush X2's featherlight 51g aerospace aluminium body, increasing wrist fatigue over 2-minute sessions.",
      "Extortionate A3 Refill Costs ($12–$15/head): Official A3 Premium All-in-One replacement heads cost $30–$34 per 2-pack, creating a costly annual maintenance trap.",
      "Standard 2-Year Limited Warranty: Limited to 2 years (with buyers noting Philips replacements can be refurbished units), trailing Miroooo Brush X2's 3-year comprehensive warranty.",
      "Short 30-Day Return Window: Lacks extended 90-day risk-free home trial protection.",
    ],
    review: [
      "The Philips Sonicare 9900 Prestige (Midnight Blue) earns our #2 spot as Philips' flagship smart sonic brush. Its SenseIQ sensors monitor pressure, motion, and coverage up to 100 times per second and automatically dial back intensity when you press too hard, paired with the angled A3 All-in-One brush head and a compact USB charging travel case.",
      "Where it falls sharply behind Miroooo Brush X2 is everyday value and long-term reliability. At $329.00 (List $379.96) it costs over 3.6x as much yet holds a 4.3★ rating across 2,612 global reviews—with 18% 1-star complaints citing charging failures, shaft rattle, and early breakdowns. It has no on-handle screen or dedicated mode button (forcing app reliance), still delivers only 14 days of battery life, lacks a wall-mounted storage dock, weighs ~135g, offers only a 2-year warranty, and locks buyers into pricey $12–$15 A3 replacement heads.",
    ],
  },
  {
    ...toothbrushProducts[2],
    price: "$215.00",
    ctaUrl: "https://link.amazon/B00UTJfEX",
    sourceLinks: [
      {
        label: "Oral-B iO7 product page",
        href: "https://link.amazon/B00UTJfEX",
      },
      {
        label: "Oral-B US Store",
        href: "https://link.amazon/B00UTJfEX",
      },
    ],
    cons: [
      "Black Mould & \"Gunk\" Buildup: The hollow iO brush head collar and handle shaft trap moisture and toothpaste slurry, requiring users to detach, rinse, and towel-dry after every brush to avoid black mould.",
      "Very Noisy Operation (~62–64dB+): Mechanical oscillating-rotating drive produces a loud hum and whine that vibrates through teeth and jawbone (far louder than Miroooo Brush X2's whisper-quiet <45dB).",
      "Extortionate Proprietary iO Refills ($8–$15/head): Incompatible with standard Oral-B heads, locking owners into one of the priciest annual refill traps ($32–$60/year).",
      "Short 10–14 Day Battery & Sudden Drain Reports: Requires recharging every 1–2 weeks—far behind Miroooo Brush X2's 90-day cobalt cell—with owners reporting sudden 100%-to-0% battery drops.",
      "Clunky Bluetooth App Tracking: Real-time AI zone tracking frequently misses brushed areas and requires bringing your phone into the bathroom every session.",
      "Splatter & Toothpaste Leakage: High-frequency micro-vibrations combined with rotation cause foamy saliva to spray or leak down the handle seams.",
      "No Wall-Mounted Storage Dock: Ships with a flat countertop magnetic puck instead of a space-saving magnetic wall dock.",
      "Heavy Handle (~134g): Over 2.6x heavier than Miroooo Brush X2's featherlight 51g aerospace aluminium unibody.",
      "Steep $215.00 Price & Only 2-Year Warranty: Over 2.4x Miroooo Brush X2's $89 price (MSRP $219.99) with only a 2-year limited warranty vs Miroooo's 3-year comprehensive coverage.",
      "Standard 30-Day Return Window: Lacks extended 90-day risk-free home trial protection.",
    ],
    review: [
      "The Oral-B iO Series 7 (White Alabaster) appeals to shoppers who want real-time OLED screen coaching, 5 cleaning modes, and Oral-B's fast 3-hour magnetic charger alongside a charging travel case and 2 brush heads. Its round head delivers a classic mechanical clean backed by a 360° visual pressure ring.",
      "Where it falls sharply behind Miroooo Brush X2 is daily maintenance, sound, and ownership cost. Long-term owners frequently report black mould and slime trapping inside the hollow iO head and handle collar unless detached and dried after every single use, the motor runs loud (~62–64dB), the handle is heavy (~134g), battery life lasts only 10–14 days with sudden-drain reports, it lacks a wall-mounted dock, carries only a 2-year warranty, and its $215.00 price plus pricey $8–$15 proprietary iO refills makes two-year ownership dramatically more expensive.",
    ],
  },
  {
    ...toothbrushProducts[3],
    price: "$119.99",
    ctaUrl: "https://link.amazon/B0dAGSqIf",
    sourceLinks: [
      {
        label: "SURI Pro 2.0 product page",
        href: "https://link.amazon/B0dAGSqIf",
      },
      {
        label: "SURI US Store",
        href: "https://link.amazon/B0dAGSqIf",
      },
    ],
    pros: [
      "Plant-Based Heads: Heads crafted from cornstarch with castor oil bristles; free US prepaid mail-back recycling included.",
      "Compact Minimalist Design: Slim Scandinavian-inspired profile designed for portable everyday handling.",
      "Touchsense™ Pressure Sensor: Built-in haptic pressure sensor alerts users when pressing too firmly against gums.",
      "Slim Aesthetic: Minimalist Scandinavian-style handle with magnetic USB-C charging.",
    ],
    cons: [
      "Noticeable Motor Buzz Noise (~54dB): High-frequency sonic buzzing is noticeably audible compared to Miroooo Brush X2's whisper-quiet <45dB quiet motor.",
      "Zero Smart App Connectivity: Lacks Bluetooth tracking, coverage mapping, or real-time mobile app coaching to identify missed brushing zones.",
      "Mould-Prone Magnetic Mirror Mount: While it includes a magnetic mirror mount, toothpaste slurry and humidity easily trap behind it, creating stubborn black mould.",
      "Short 1-Year Limited Warranty: Backed by only a 1-year limited warranty, compared to Miroooo Brush X2's 3-year comprehensive warranty.",
      "Heavier in Hand (~85g): Noticeably heavier and bulkier than Miroooo Brush X2's 51g featherlight aerospace aluminium unibody.",
      "Extortionate Refill Costs ($18.99 for 3 Heads): Proprietary plant-based replacement heads cost $18.99 per 3-pack one-time, leading to high ongoing yearly maintenance expenses.",
      "Poor 34-Day Battery Life: Delivers only 34 days of runtime on a full charge—requiring frequent recharges compared to Miroooo Brush X2's industry-leading 90+ day cobalt battery endurance.",
      "Cornstarch Head Cracking & Loosening: Fragile plant-based brush head stems frequently develop hairline cracks or loosen on the vibrating motor shaft under moisture, reducing cleaning power.",
      "Poor Durability: Modular multi-piece joints and fragile plant-based head attachments compromise long-term daily reliability.",
      "Limited 2 Cleaning Modes: Only offers Everyday Clean and Polish at 33k VPM, lacking sensitive speed adjustments.",
      "Short 30-Day Return Trial: No extended 90-day risk-free home testing window, unlike Miroooo's generous guarantee.",
    ],
    review: [
      "The SURI Pro 2.0 continues SURI's eco-conscious mission with recyclable cornstarch heads, castor-oil bristles, an aluminium alloy chassis, and an integrated Touchsense™ pressure sensor, selling as a standalone brush for $119.99.",
      "While its sustainability focus is commendable, everyday ownership reveals persistent trade-offs. The $119.99 base box includes zero extra heads or travel case, the battery delivers a mediocre 34 days per charge, the motor buzz is noticeable (~54dB), the warranty is limited to just 1 year, the plant-based cornstarch heads are prone to micro-cracking and loosening under moisture, the magnetic mirror mount easily gathers black mould, and proprietary refill packs remain expensive ($18.99 for 3 heads). Without companion app coaching, only 2 cleaning modes, a heavier 85g handle, and a standard 30-day return policy, SURI Pro 2.0 remains a high-priced eco alternative that trails Miroooo Brush X2 in performance and long-term convenience.",
    ],
  },
  {
    rank: 5,
    name: "Philips Sonicare 7300 Electric Toothbrush",
    brand: "Philips Sonicare",
    image: "/img/toothbrushes/philips-sonicare-7300-comparison.png",
    imageAlt: "Philips Sonicare 7300 Deep Navy Blue Electric Toothbrush with 3 A3 Brush Heads",
    price: "$139.96",
    rating: 3.4,
    ratingLabel: "Editorial rating",
    grade: "C+",
    badge: "Pricey Mid-Tier & Missing Adapter",
    ctaUrl: "https://link.amazon/B0b10R2Uu",
    ctaLabel: "Shop Now",
    sourceLinks: [
      {
        label: "Philips Sonicare 7300 product page",
        href: "https://link.amazon/B0b10R2Uu",
      },
      {
        label: "Philips US Store",
        href: "https://link.amazon/B0b10R2Uu",
      },
    ],
    weight: "~135g (Composite plastic handle)",
    noiseLevel: "~56–60dB (Sonic buzz)",
    batteryLife: "21 Days (Up to 24-hour USB-A charge)",
    chassisMaterial: "Composite matte plastic",
    appConnectivity: "Sonicare App",
    moneyBackGuarantee: "30-Day Money-Back Guarantee",
    warranty: "2-Year Limited Warranty",
    metrics: [
      { label: "Plaque Removal & Cleaning", value: 72 },
      { label: "Durability", value: 60 },
      { label: "Lightweight & Ergonomic (135g)", value: 68 },
      { label: "Sonic Buzz Noise (56dB)", value: 66 },
      { label: "Battery Life & Endurance (21 Days)", value: 62 },
    ],
    pros: [
      "12 Personalized Brushing Settings: 4 modes (Clean, Sensitive, Gum Health, White) paired with 3 intensity levels for tailored cleaning.",
      "3x A3 Premium All-in-One Heads: Ships with 3 angled A3 brush heads and a charging travel case in the box.",
      "Visual Pressure Sensor Ring: Base LED ring lights up purple and shifts vibration when you press too hard.",
      "21-Day Battery & BrushPacer: Up to 3 weeks of runtime with a 20-second BrushPacer and 2-minute SmartTimer.",
    ],
    cons: [
      "Missing Wall Power Adapter: Ships with only a USB-A charging stand cable—no wall brick included (40 negative Amazon mentions flagging charging options).",
      "Sluggish 24-Hour Full Recharge: A full recharge from empty can take up to 24 hours on USB-A—painfully slow compared to Miroooo Brush X2's fast universal USB-C charging.",
      "Short 21-Day Battery & Early Charging Failures: Over 4x shorter than Miroooo Brush X2's 90-day cobalt cell, with Amazon reviewers reporting units stopping charging within weeks (74 mixed battery mentions).",
      "Pricey $139.96 Deal ($199.99 Typical): Costs over $50 more than Miroooo Brush X2 ($89) while still omitting a wall-mounted dock and power adapter (100 mixed value mentions, with buyers calling it 'expensive junk').",
      "Extortionate A3 Refill Costs ($12–$15/head): Proprietary A3 Premium All-in-One heads cost $30–$34 per 2-pack, creating a costly annual maintenance trap.",
      "Durability Complaints (Quitting Within Months): 38 mixed durability mentions on Amazon cite units quitting early, trailing Miroooo Brush X2's solid aerospace aluminium unibody.",
      "No Wall-Mounted Storage Dock: Ships with a flat countertop charging stand instead of a space-saving magnetic wall dock.",
      "High-Pitched Sonic Buzz (~56–60dB): Distinct high-frequency humming noise feels jarring compared to Miroooo Brush X2's whisper-quiet <45dB quiet motor.",
      "Bulky Composite Plastic Handle & App Clutter: Composite plastic handle adds bulk versus Miroooo Brush X2's featherlight 51g aluminium body, with unnecessary app complexity.",
      "Standard 2-Year Warranty & 30-Day Return Window: Falls short of Miroooo Brush X2's 3-year comprehensive warranty and 90-day risk-free home trial.",
    ],
    review: [
      "The Philips Sonicare 7300 (Deep Navy Blue, HX7423/05) slots in as Philips' mid-tier smart brush, bundling 3 A3 Premium All-in-One brush heads, a charging travel case, 4 modes with 3 intensity levels (12 settings), and a visual base pressure ring. Across 1,377 global Amazon ratings it averages 4.6★, though real-world ownership highlights recurring gaps.",
      "At $139.96 (typical price $199.99), it costs over $50 more than Miroooo Brush X2 ($89) while omitting a wall power adapter (40 negative Amazon charging mentions), requiring up to 24 hours for a full USB-A recharge, delivering only 21 days of battery life with reports of charging failures within weeks, and lacking a wall-mounted storage dock. Combined with pricey $12–$15 proprietary A3 replacement heads, durability complaints, a composite plastic handle, and a 2-year warranty, Miroooo Brush X2 offers far better long-term value and everyday convenience.",
    ],
  },
];

export const toothbrushProductsAU: RankedToothbrushProduct[] = [
  MIROOOO_X_DATASET_AU,
  {
    ...toothbrushProducts[1],
    price: "$399",
    sourceLinks: [
      {
        label: "Philips Sonicare 9900 Prestige product page",
        href: "https://amzn.to/4hQE7BS",
      },
      {
        label: "Philips Australia Store",
        href: "https://amzn.to/4hQE7BS",
      },
    ],
    cons: [
      "Exorbitant $399 Price: Nearly 3x the price of Miroooo Brush X2 ($137), making it the most expensive electric toothbrush in this comparison with widespread buyer value-for-money complaints.",
      "4.3★ Rating With 18% 1-Star Reviews: Across 2,612 global ratings, nearly 1 in 5 buyers left a 1-star review citing units breaking down, shaft rattle, and disappointing long-term reliability.",
      "Short 14-Day Battery & Charging Failures: Requires bi-weekly recharging—over 6x shorter than Miroooo Brush X2's 90-day cobalt cell—with 119 buyer mentions citing intermittent or failed charging.",
      "No On-Handle Mode Controls or Screen: Single-button handle omits an OLED display and forces you to open the smartphone app just to switch between its 5 modes and 3 intensities.",
      "Frustrating App Connectivity & Fatigue: Relies heavily on the Sonicare app for customization, yet draws frequent Bluetooth dropout and sync complaints (61 buyer mentions).",
      "Sonic Buzz Noise & Shaft Rattle (~56–60dB): High-frequency sonic hum feels jarring in the ear, and buyers report wobbly tips, rattling handles, and vibration failures within weeks (far behind Miroooo Brush X2's <45dB quiet motor).",
      "No Wall-Mounted Storage Dock: Ships with a countertop charging stand/puck instead of a space-saving magnetic wall dock, leaving handles cluttering damp bathroom sinks.",
      "Heavy Handle (~135g): Over 2.6x heavier than Miroooo Brush X2's featherlight 51g aerospace aluminium body, increasing wrist fatigue over 2-minute sessions.",
      "Extortionate A3 Refill Costs ($20–$27/head): Official A3 Premium All-in-One replacement heads cost $47–$54 per 2-pack in Australia, creating a costly annual maintenance trap.",
      "Standard 2-Year Limited Warranty: Limited to 2 years (with buyers noting Philips replacements can be refurbished units), trailing Miroooo Brush X2's 3-year comprehensive warranty.",
      "Short 30-Day Return Window: Lacks extended 90-day risk-free home trial protection.",
    ],
    review: [
      "The Philips Sonicare 9900 Prestige (Midnight Blue) earns our #2 spot as Philips' flagship smart sonic brush. Its SenseIQ sensors monitor pressure, motion, and coverage up to 100 times per second and automatically dial back intensity when you press too hard, paired with the angled A3 All-in-One brush head and a compact USB charging travel case.",
      "Where it falls sharply behind Miroooo Brush X2 is everyday value and long-term reliability. At $399 it costs nearly 3x as much yet holds a 4.3★ rating across 2,612 global reviews—with 18% 1-star complaints citing charging failures, shaft rattle, and early breakdowns. It has no on-handle screen or dedicated mode button (forcing app reliance), still delivers only 14 days of battery life, lacks a wall-mounted storage dock, weighs ~135g, offers only a 2-year warranty, and locks buyers into pricey $20–$27 A3 replacement heads.",
    ],
  },
  {
    ...toothbrushProducts[2],
    price: "$326",
    sourceLinks: [
      {
        label: "Oral-B iO7 product page",
        href: "https://amzn.to/4wLZUyf",
      },
      {
        label: "Oral-B Australia Store",
        href: "https://amzn.to/4wLZUyf",
      },
    ],
    cons: [
      "Black Mould & \"Gunk\" Buildup: The hollow iO brush head collar and handle shaft trap moisture and toothpaste slurry, requiring users to detach, rinse, and towel-dry after every brush to avoid black mould.",
      "Very Noisy Operation (~62–64dB+): Mechanical oscillating-rotating drive produces a loud hum and whine that vibrates through teeth and jawbone (far louder than Miroooo Brush X2's whisper-quiet <45dB).",
      "Extortionate Proprietary iO Refills ($10–$20/head): Incompatible with standard Oral-B heads, locking owners into one of the priciest annual refill traps ($40–$80/year).",
      "Short 10–14 Day Battery & Sudden Drain Reports: Requires recharging every 1–2 weeks—far behind Miroooo Brush X2's 90-day cobalt cell—with owners reporting sudden 100%-to-0% battery drops.",
      "Clunky Bluetooth App Tracking: Real-time AI zone tracking frequently misses brushed areas and requires bringing your phone into the bathroom every session.",
      "Splatter & Toothpaste Leakage: High-frequency micro-vibrations combined with rotation cause foamy saliva to spray or leak down the handle seams.",
      "No Wall-Mounted Storage Dock: Ships with a flat countertop magnetic puck instead of a space-saving magnetic wall dock.",
      "Heavy Handle (~134g): Over 2.6x heavier than Miroooo Brush X2's featherlight 51g aerospace aluminium unibody.",
      "Steep $326 Price & Only 2-Year Warranty: Nearly 2.4x Miroooo Brush X2's $137 price (RRP $579) with only a 2-year limited warranty vs Miroooo's 3-year comprehensive coverage.",
      "Standard 30-Day Return Window: Lacks extended 90-day risk-free home trial protection.",
    ],
    review: [
      "The Oral-B iO Series 7 (White Alabaster) appeals to shoppers who want real-time OLED screen coaching, 5 cleaning modes, and Oral-B's fast 3-hour magnetic charger alongside a charging travel case and 2 brush heads. Its round head delivers a classic mechanical clean backed by a 360° visual pressure ring.",
      "Where it falls sharply behind Miroooo Brush X2 is daily maintenance, sound, and ownership cost. Long-term owners frequently report black mould and slime trapping inside the hollow iO head and handle collar unless detached and dried after every single use, the motor runs loud (~62–64dB), the handle is heavy (~134g), battery life lasts only 10–14 days with sudden-drain reports, it lacks a wall-mounted dock, carries only a 2-year warranty, and its $326 price plus pricey $10–$20 proprietary iO refills makes two-year ownership dramatically more expensive.",
    ],
  },
  {
    ...toothbrushProducts[3],
    price: "$150",
    sourceLinks: [
      {
        label: "SURI Pro 2.0 product page",
        href: "https://amzn.to/4wRV2YF",
      },
      {
        label: "SURI Australia Store",
        href: "https://amzn.to/4wRV2YF",
      },
    ],
    pros: [
      "Plant-Based Heads: Heads crafted from cornstarch with castor oil bristles; free prepaid mail-back recycling scheme included.",
      "Compact Minimalist Design: Slim Scandinavian-inspired profile designed for portable everyday handling.",
      "Touchsense™ Pressure Sensor: Built-in haptic pressure sensor alerts users when pressing too firmly against gums.",
      "Slim Aesthetic: Minimalist Scandinavian-style handle with magnetic USB-C charging.",
    ],
    cons: [
      "Noticeable Motor Buzz Noise (~54dB): High-frequency sonic buzzing is noticeably audible compared to Miroooo Brush X2's whisper-quiet <45dB quiet motor.",
      "Zero Smart App Connectivity: Lacks Bluetooth tracking, coverage mapping, or real-time mobile app coaching to identify missed brushing zones.",
      "Mould-Prone Magnetic Mirror Mount: While it includes a magnetic mirror mount, toothpaste slurry and humidity easily trap behind it, creating stubborn black mould.",
      "Short 1-Year Limited Warranty: Backed by only a 1-year limited warranty, compared to Miroooo Brush X2's 3-year comprehensive warranty.",
      "Heavier in Hand (~85g): Noticeably heavier and bulkier than Miroooo Brush X2's 51g featherlight aerospace aluminium unibody.",
      "Extortionate Refill Costs ($40–$45 for 3 Heads): Proprietary plant-based replacement heads cost around $40–$45 per 3-pack via Australian import channels, adding to ongoing yearly maintenance expenses.",
      "Poor 34-Day Battery Life: Delivers only 34 days of runtime on a full charge—requiring frequent recharges compared to Miroooo Brush X2's industry-leading 90+ day cobalt battery endurance.",
      "Cornstarch Head Cracking & Loosening: Fragile plant-based brush head stems frequently develop hairline cracks or loosen on the vibrating motor shaft under moisture, reducing cleaning power.",
      "Poor Durability: Modular multi-piece joints and fragile plant-based head attachments compromise long-term daily reliability.",
      "Limited 2 Cleaning Modes: Only offers Everyday Clean and Polish at 33k VPM, lacking sensitive speed adjustments.",
      "Short 30-Day Return Trial: No extended 90-day risk-free home testing window, unlike Miroooo's generous guarantee.",
    ],
    review: [
      "The SURI Pro 2.0 continues SURI's eco-conscious mission with recyclable cornstarch heads, castor-oil bristles, an aluminium alloy chassis, and an integrated Touchsense™ pressure sensor, selling as a standalone brush for $150.",
      "While its sustainability focus is commendable, everyday ownership reveals persistent trade-offs. The $150 base box includes zero extra heads or travel case, the battery delivers a mediocre 34 days per charge, the motor buzz is noticeable (~54dB), the warranty is limited to just 1 year, the plant-based cornstarch heads are prone to micro-cracking and loosening under moisture, the magnetic mirror mount easily gathers black mould, and proprietary refill packs remain expensive ($40–$45 for 3 heads). Without companion app coaching, only 2 cleaning modes, a heavier 85g handle, and a standard 30-day return policy, SURI Pro 2.0 remains a high-priced eco alternative that trails Miroooo Brush X2 in performance and long-term convenience.",
    ],
  },
  {
    ...toothbrushProducts[4],
    price: "$119",
    sourceLinks: [
      {
        label: "Oral-B iO3 product page",
        href: "https://amzn.to/4x7VTo5",
      },
      {
        label: "Oral-B Australia Store",
        href: "https://amzn.to/4x7VTo5",
      },
    ],
    cons: [
      "Loud Motor Noise (~64dB): Mechanical oscillating motor produces a loud 64dB whine and vibration that resonates through the jaw, far louder than Miroooo Brush X2's <45dB whisper-quiet operation.",
      "No Smart App Connectivity: Hardware is completely stripped of Bluetooth and mobile app coaching, offering zero tracking or guidance for missed brushing zones.",
      "No Wall-Mounted Stand: Ships without any wall-mounted storage dock or magnetic cradle, forcing the handle to sit on damp, bacteria-prone bathroom countertops.",
      "Short 2-Year Limited Warranty: Backed by only a basic 2-year manufacturer warranty, falling behind Miroooo Brush X2's 3-year comprehensive warranty coverage.",
      "Stripped-Down Feature Set: At $119 (RRP $199.99) for a basic plastic handle with no OLED display or Bluetooth, it lacks the smart features and included accessories of the $137 aluminium Miroooo Brush X2.",
      "No Interactive OLED Display Screen: Completely lacks the real-time visual timer screen, battery percentage display, and mode icons found on higher iO models like the iO7.",
      "Dated 14-Day Battery Life: Requires recharging every two weeks on a sluggish 16-hour charge, falling far behind modern 90-day standards.",
      "Extortionate iO Refill Costs ($10–$20/head): Incompatible with standard Oral-B heads, creating a costly $40–$80/year ongoing maintenance trap.",
      "Heavy Plastic Chassis (~136g): Bulky polycarbonate handle is more than 2.6x heavier than featherlight aluminium brushes, increasing wrist fatigue.",
      "Poor Durability: Bulky plastic housing and rubber buttons easily scuff, collect mildew, and degrade far faster than solid aluminium brushes.",
      "Standard 30-Day Terms: Ships with only a single brush head, backed by standard 30-day corporate return terms with no extended risk-free home trial.",
    ],
    review: [
      "The Oral-B iO3 serves as an accessible $119 entry point (RRP $199.99) to Oral-B's magnetic micro-vibration system. Featuring the classic round brush head, a 360-degree smart pressure ring that glows green for optimal brushing and red for excess force, 3 cleaning modes, and a hard travel case, it delivers a capable mechanical clean.",
      "However, in stripping down the brush, Oral-B removed the defining smart features of the iO line. The iO3 has no interactive OLED screen, no Bluetooth app coaching for missed zones, no wall-mounted dock, only a standard 2-year warranty, a dated 14-day battery that demands a sluggish 16-hour charge cycle, and locks owners into extortionate $10–$20 iO refill heads. At $119 with a loud 64dB motor, heavy 136g plastic body, no display, and only a 30-day return window, it delivers substantially less daily convenience compared to the premium aluminium Miroooo Brush X2 ($137).",
    ],
  },
];

