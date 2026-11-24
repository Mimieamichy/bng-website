import type { ImageKey } from "@/lib/images";

export type Colour = {
  name: string;
  hex: string;
  secondaryHex?: string | undefined;
  secondaryName?: string | undefined;
  isDual?: boolean | undefined;
};
export type Spec = { label: string; value: string };
export type Faq = { q: string; a: string };

export type ProductStyleItem = {
  id: string;
  name: string;
  summary: string;
  image: ImageKey | string;
  images?: (ImageKey | string)[];
  features?: string[];
};

export type ProductGlazingItem = {
  id: string;
  name: string;
  summary: string;
  image: ImageKey | string;
  rating?: string;
  uValue?: string;
  features?: string[];
};

export type Product = {
  slug: string;
  name: string;
  shortName?: string | undefined;
  category: CategorySlug;
  summary: string;
  intro: string;
  image: ImageKey | string;
  gallery: (ImageKey | string)[];
  benefits: { title: string; text: string }[];
  styles: string[];
  materials: string[];
  colours: Colour[];
  specs: Spec[];
  installation: string[];
  maintenance: string[];
  faqs: Faq[];
  popular?: boolean | undefined;
  styleItems?: ProductStyleItem[] | undefined;
  glazingItems?: ProductGlazingItem[] | undefined;
};

export type CategorySlug = "windows" | "doors" | "roofline-cladding";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: ImageKey | string;
  highlights: string[];
};

export const COLOURS = {
  white: { name: "Pure White", hex: "#F7F7F5" },
  cream: { name: "Cream", hex: "#EFE6D2" },
  anthracite: { name: "Anthracite Grey", hex: "#383E42" },
  black: { name: "Jet Black", hex: "#121212" },
  agate: { name: "Agate Grey", hex: "#B5B8B1" },
  green: { name: "Chartwell Green", hex: "#9DAF9A" },
  crimson: { name: "Heritage Crimson", hex: "#9D2741" },
  oak: { name: "Golden Oak", hex: "#B5813F" },
  rosewood: { name: "Rosewood", hex: "#5C2E22" },
  duckegg: { name: "Duck Egg Blue", hex: "#B9CFCB" },
  navy: { name: "Midnight Navy", hex: "#1F2A44" },
  sage: { name: "Sage", hex: "#8A9A7B" },
} satisfies Record<string, Colour>;

export const DUAL_COLOURS: Colour[] = [
  {
    name: "Anthracite & Pure White",
    hex: COLOURS.anthracite.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Heritage Crimson & Pure White",
    hex: COLOURS.crimson.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Chartwell Green & Pure White",
    hex: COLOURS.green.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Jet Black & Pure White",
    hex: COLOURS.black.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Agate Grey & Pure White",
    hex: COLOURS.agate.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Golden Oak & Cream",
    hex: COLOURS.oak.hex,
    secondaryHex: COLOURS.cream.hex,
    secondaryName: COLOURS.cream.name,
    isDual: true,
  },
  {
    name: "Midnight Navy & Pure White",
    hex: COLOURS.navy.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Sage & Pure White",
    hex: COLOURS.sage.hex,
    secondaryHex: COLOURS.white.hex,
    secondaryName: COLOURS.white.name,
    isDual: true,
  },
  {
    name: "Rosewood & Cream",
    hex: COLOURS.rosewood.hex,
    secondaryHex: COLOURS.cream.hex,
    secondaryName: COLOURS.cream.name,
    isDual: true,
  },
  {
    name: "Anthracite & Agate Grey",
    hex: COLOURS.anthracite.hex,
    secondaryHex: COLOURS.agate.hex,
    secondaryName: COLOURS.agate.name,
    isDual: true,
  },
  {
    name: "Pure White & Cream",
    hex: COLOURS.white.hex,
    secondaryHex: COLOURS.cream.hex,
    secondaryName: COLOURS.cream.name,
    isDual: true,
  },
  {
    name: "Jet Black & Anthracite",
    hex: COLOURS.black.hex,
    secondaryHex: COLOURS.anthracite.hex,
    secondaryName: COLOURS.anthracite.name,
    isDual: true,
  },
];

const c = (...keys: (keyof typeof COLOURS)[]): Colour[] => keys.map((k) => COLOURS[k] as Colour);

export const CATEGORIES: Category[] = [
  {
    slug: "windows",
    name: "Windows",
    shortName: "Windows",
    tagline: "Light, warmth and security in every frame.",
    description:
      "Energy-efficient windows made to measure for your home, from slim aluminium casements to traditional sliding sashes.",
    image: "/upvc-Casement Window1.jpg",
    highlights: ["Made to measure", "Double & triple glazing", "Multi-point locking"],
  },
  {
    slug: "doors",
    name: "Doors",
    shortName: "Doors",
    tagline: "A first impression that lasts for decades.",
    description:
      "Front, back, patio and bifold doors engineered for security and designed to suit every style of home.",
    image: "/composite-Front Entrance Doors1.jpg",
    highlights: ["Enhanced security locks", "Weather-sealed", "Hundreds of styles"],
  },
  {
    slug: "roofline-cladding",
    name: "Roofline",
    shortName: "Roofline",
    tagline: "Protect your home from the top down.",
    description:
      "Low-maintenance fascias, soffits, guttering and exterior cladding that protect and transform your home.",
    image: "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
    highlights: ["Low maintenance", "Weather protection", "Modern finishes"],
  },
];

/* ---------- Shared category content ---------- */

const WINDOW_BASE = {
  materials: ["uPVC", "Aluminium", "Engineered timber"],
  colours: c("white", "cream", "anthracite", "black", "agate", "green", "oak", "rosewood"),
  installation: [
    "Free home survey and precise laser measurement by a qualified surveyor.",
    "Windows manufactured to your exact specification.",
    "Old frames removed with care; openings prepared and made good.",
    "New windows fitted, sealed and tested by our own trained installers.",
    "Full walkthrough, clean-up and removal of all waste.",
  ],
  maintenance: [
    "Wipe frames with warm soapy water every few months; avoid abrasive cleaners.",
    "Lightly oil hinges and locking points once a year.",
    "Keep drainage slots at the bottom of the frame clear of debris.",
    "Check seals annually and contact our support team if you notice draughts.",
  ],
  faqs: [
    { q: "How long does window installation take?", a: "Most homes are completed in one to three days depending on the number of windows." },
    { q: "Do you need to remove internal plaster?", a: "Rarely. Our installers work carefully to keep surrounding walls intact and make good any minor disturbance." },
    { q: "Can I choose different colours inside and outside?", a: "Yes. Most frames can be dual-coloured, for example white inside and anthracite grey outside." },
  ],
};

const DOOR_BASE = {
  materials: ["Composite", "uPVC", "Aluminium", "Engineered timber"],
  colours: c("anthracite", "black", "crimson", "navy", "green", "white", "oak", "duckegg"),
  installation: [
    "Free survey to measure the opening and agree hardware and glazing.",
    "Door and frame manufactured to fit your opening precisely.",
    "Old door removed and opening prepared.",
    "New door fitted, sealed, locks tested and keys handed over.",
    "Walkthrough of locking and care, then a full clean-up.",
  ],
  maintenance: [
    "Clean the door and glass with mild soapy water; dry with a soft cloth.",
    "Lubricate hinges and the multi-point lock mechanism twice a year.",
    "Check the threshold drainage and weather seals for debris.",
    "Avoid solvent-based cleaners on painted or foiled finishes.",
  ],
  faqs: [
    { q: "How secure are your doors?", a: "Every door is fitted with a multi-point locking system and anti-snap cylinders as standard." },
    { q: "Can I see the colour before ordering?", a: "Yes — use our visualiser online, or ask your design consultant to bring physical samples to your home." },
    { q: "How long does a new door take to arrive?", a: "Typical lead times are four to six weeks from survey, depending on style and glazing." },
  ],
};

const ROOF_BASE = {
  materials: ["uPVC", "Aluminium", "Composite", "Cast-iron effect"],
  colours: c("white", "black", "anthracite", "agate", "oak", "rosewood"),
  installation: [
    "Free inspection of your existing roofline and drainage.",
    "Scaffolding or access towers erected safely.",
    "Old boards and gutters removed; rafters checked and repaired where needed.",
    "New boards, vents and drainage installed and aligned.",
    "Scaffold removed and site cleaned.",
  ],
  maintenance: [
    "Clear leaves from gutters in autumn and spring.",
    "Wash boards with warm soapy water once a year.",
    "Check downpipe joints after heavy storms.",
    "No painting required — ever.",
  ],
  faqs: [
    { q: "Do you cap over old boards?", a: "We recommend full replacement so we can check the timbers underneath, but capping is available where suitable." },
    { q: "Will roofline replacement disturb my roof tiles?", a: "Only the bottom row of tiles is lifted and re-laid with an eaves protection system." },
    { q: "How long does it take?", a: "A typical house is completed in two to four days." },
  ],
};

/* ---------- Reusable Category Style & Glazing Collections ---------- */

export const UPVC_WINDOW_STYLES: ProductStyleItem[] = [
  {
    id: "casement",
    name: "Casement Windows",
    summary: "The versatile, side-hung classic that suits almost any home. Top-hung, side-hung and fixed combinations.",
    image: "/upvc-Casement Window1.jpg",
    images: ["/upvc-Casement Window1.jpg", "/upvc-Casement Window2.jpg", "/upvc-Casement Window3.jpg"],
    features: ["Top or side hung sashes", "Multi-point shootbolt locking", "Egress fire escape options"],
  },
  {
    id: "flush-casement",
    name: "Flush Casement Windows",
    summary: "Sashes sit perfectly flush with the outer frame for a sleek, authentic architectural timber-look joinery finish.",
    image: "/upvc-Flush Casement Window1.jpg",
    images: ["/upvc-Flush Casement Window1.jpg", "/upvc-Flush Casement Window2.jpg", "/upvc-Flush Casement Window3.jpg"],
    features: ["Seamless flush exterior", "Mechanical timber-style joints", "Modern or heritage hardware"],
  },
  {
    id: "tilt-and-turn",
    name: "Tilt & Turn Windows",
    summary: "Dual opening: tilt inward from top for secure ventilation, or swing fully inward for easy indoor cleaning.",
    image: "/upvc-Tilt & Turn Window1.jpg",
    images: ["/upvc-Tilt & Turn Window1.jpg", "/upvc-Tilt & Turn Window2.jpg", "/upvc-Tilt & Turn Window3.jpg"],
    features: ["Child-safe tilt ventilation", "90° turn for easy indoor cleaning", "Ideal for upper floors & apartments"],
  },
  {
    id: "bay-bow",
    name: "Bay Windows",
    summary: "Project outward from your home's exterior to capture panoramic natural light and expand internal floor space.",
    image: "/upvc-Bay Window1.jpg",
    images: ["/upvc-Bay Window1.jpg", "/upvc-Bay Window2.jpg", "/upvc-Bay Window3.jpg"],
    features: ["Expands internal room feel", "Panoramic 3-direction views", "Reinforced structural bay poles"],
  },
  {
    id: "sliding-sash",
    name: "Sash Windows",
    summary: "Classic Georgian and Victorian vertical sliding elegance with modern draught-free spiral balances.",
    image: "/upvc-Sash Window1.jpg",
    images: ["/upvc-Sash Window1.jpg", "/upvc-Sash Window2.jpg", "/upvc-Sash Window3.jpg"],
    features: ["Authentic run-through horns", "Tilt-in sashes for cleaning", "Brush-pile weather seals"],
  },
];

export const ALUMINIUM_WINDOW_STYLES: ProductStyleItem[] = [
  {
    id: "casement",
    name: "Casement Windows",
    summary: "Ultra-slim aluminium frames with maximum glass area and robust multi-point security.",
    image: "/Aluminium-Casement Windows1.jpg",
    images: ["/Aluminium-Casement Windows1.jpg", "/Aluminium-Casement Windows2.jpg", "/Aluminium-Casement Windows3.jpg"],
    features: ["Ultra-slim sightlines", "Thermally broken aluminium", "Multi-point locking"],
  },
  {
    id: "flush-casement",
    name: "Flush Casement Windows",
    summary: "Contemporary architectural flush finish designed to sit flat with the external masonry.",
    image: "/Aluminium-Flush Casement Windows1.jpg",
    images: ["/Aluminium-Flush Casement Windows1.jpg", "/Aluminium-Flush Casement Windows2.jpg", "/Aluminium-Flush Casement Windows3.jpg"],
    features: ["Clean flush exterior", "Crisp mitred corners", "High thermal efficiency"],
  },
  {
    id: "tilt-and-turn",
    name: "Tilt & Turn Windows",
    summary: "Versatile dual-action opening engineered in high-strength architectural aluminium.",
    image: "/Aluminium-Tilt & Turn Windows1.jpg",
    images: ["/Aluminium-Tilt & Turn Windows1.jpg", "/Aluminium-Tilt & Turn Windows2.jpg", "/Aluminium-Tilt & Turn Windows3.jpg"],
    features: ["Dual-opening versatility", "Inward tilt ventilation", "Ideal for large apertures"],
  },
  {
    id: "bay-bow",
    name: "Bay Windows",
    summary: "Structural aluminium bay windows offering dramatic panoramic glass surfaces.",
    image: "/Aluminium-Bay Window1.jpg",
    images: ["/Aluminium-Bay Window1.jpg", "/Aluminium-Bay Window2.jpg", "/Aluminium-Bay Window3.jpg"],
    features: ["Structural load-bearing posts", "Maximized light capture", "Panoramic view profiles"],
  },
  {
    id: "sliding-sash",
    name: "Sash Windows",
    summary: "Modern high-precision sliding sash mechanisms crafted in durable powder-coated aluminium.",
    image: "/Aluminium-Sash Window1.jpg",
    images: ["/Aluminium-Sash Window1.jpg", "/Aluminium-Sash Window2.jpg", "/Aluminium-Sash Window3.jpg"],
    features: ["Smooth glide balance", "Slim heritage proportions", "Zero maintenance finish"],
  },
];

export const TIMBER_WINDOW_STYLES: ProductStyleItem[] = [
  {
    id: "casement",
    name: "Casement Windows",
    summary: "Sustainably sourced engineered timber casement windows with traditional joinery details.",
    image: "/Engineered Timber-Casement Windows1.jpg",
    images: ["/Engineered Timber-Casement Windows1.jpg", "/Engineered Timber-Casement Windows2.jpg", "/Engineered Timber-Casement Windows3.jpg"],
    features: ["Engineered multi-layer timber", "Traditional timber detailing", "Factory microporous finish"],
  },
  {
    id: "flush-casement",
    name: "Flush Casement Windows",
    summary: "Authentic cottage and period flush casements with traditional timber butt hinges and peg stays.",
    image: "/Engineered Timber-Flush Casement Windows1.jpg",
    images: ["/Engineered Timber-Flush Casement Windows1.jpg", "/Engineered Timber-Flush Casement Windows2.jpg", "/Engineered Timber-Flush Casement Windows3.jpg"],
    features: ["Authentic flush sash lines", "Heritage ironmongery options", "High insulation multi-layer core"],
  },
  {
    id: "tilt-and-turn",
    name: "Tilt & Turn Windows",
    summary: "Engineered timber strength combined with modern dual-opening convenience.",
    image: "/Engineered Timber-Tilt & Turn Windows1.jpg",
    images: ["/Engineered Timber-Tilt & Turn Windows1.jpg", "/Engineered Timber-Tilt & Turn Windows2.jpg", "/Engineered Timber-Tilt & Turn Windows3.jpg"],
    features: ["Modern tilt & turn convenience", "Natural wood warmth", "Multipoint acoustic perimeter seal"],
  },
  {
    id: "bay-bow",
    name: "Bay Windows",
    summary: "Hand-finished timber bay window frames that add timeless warmth and character.",
    image: "/Engineered Timber-Bay Windows1.jpg",
    images: ["/Engineered Timber-Bay Windows1.jpg", "/Engineered Timber-Bay Windows2.jpg", "/Engineered Timber-Bay Windows3.jpg"],
    features: ["Handcrafted timber joints", "Panoramic architectural presence", "Full structural warranty"],
  },
  {
    id: "sliding-sash",
    name: "Sash Windows",
    summary: "Traditional timber sliding sash windows with authentic cords, weights, or spiral balances.",
    image: "/Engineered Timber-Sasha Windows1.jpg",
    images: ["/Engineered Timber-Sasha Windows1.jpg", "/Engineered Timber-Sasha Windows2.jpg", "/Engineered Timber-Sasha Windows3.jpg"],
    features: ["Authentic sash horns", "Conservation area approved styling", "Modern draught-proof seals"],
  },
];

export const WINDOW_STYLES: ProductStyleItem[] = UPVC_WINDOW_STYLES;

export const WINDOW_GLAZING: ProductGlazingItem[] = [
  {
    id: "ultimate-window",
    name: "Ultimate Window",
    summary:
      "High-quality PVC-U profile system incorporating state-of-the-art recycling technology.",
    image: "ultimate",
    features: ["Argon gas", "8mm in-line flipper gaskets", "Warm-edge spacer bar"],
  },
  {
    id: "energy-efficient-window",
    name: "Energy Efficient Window",
    summary:
      "Designed to reduce heat loss and save money on energy bills year-round.",
    image: "doubleGlazing",
    features: [
      "Peak thermal comfort in cold weather",
      "Great U-value",
      "Multiple chambers",
    ],
  },
  {
    id: "noise-reduction",
    name: "Noise Reduction",
    summary:
      "Engineered to block external noise so you enjoy complete peace in your home.",
    image: "interiorWindows",
    features: [
      "Argon gas filled",
      "Designed to keep noise out",
      "Enjoy the peace of your home",
    ],
  },
  {
    id: "clear-obscure",
    name: "Clear & Obscure Glass",
    summary:
      "Choose from our clear, obscure, or handcrafted specially designed patterns for bathrooms, living rooms, bedrooms or entrances without losing natural light.",
    image: "casementWindows",
    features: [
      "Maximises light transmission",
      "Toughened safety glass standard",
      "Crafted by highly trained people",
    ],
  },
];

export const COMPOSITE_DOOR_STYLES: ProductStyleItem[] = [
  {
    id: "front-entrance",
    name: "Front Entrance Doors",
    summary: "High-security composite entrance doors with reinforced insulating core and authentic woodgrain finish.",
    image: "/composite-Front Entrance Doors1.jpg",
    images: ["/composite-Front Entrance Doors1.jpg", "/composite-Front Entrance Doors2.jpg", "/composite-Front Entrance Doors3.jpg"],
    features: ["Ultion 3-star anti-snap cylinder", "Multi-point hook locking", "Low threshold mobility options"],
  },
  {
    id: "contemporary-urban",
    name: "Contemporary Urban Collection",
    summary: "Modern grooved panel designs, long brushed stainless steel bar handles and offset architectural glazing.",
    image: "/composite-Contemporary Urban Collection1.jpg",
    images: ["/composite-Contemporary Urban Collection1.jpg", "/composite-Contemporary Urban Collection2.jpg", "/composite-Contemporary Urban Collection3.jpg"],
    features: ["Sleek modern grooves", "Designer bar handles & escutcheons", "Modern satin & sandblasted glass"],
  },
  {
    id: "traditional-cottage",
    name: "Classic Heritage & Cottage",
    summary: "Country cottage tongue-and-groove styles with decorative leaded glass and traditional ironmongery.",
    image: "/composite-Classic Heritage & Cottage1.jpg",
    images: ["/composite-Classic Heritage & Cottage1.jpg", "/composite-Classic Heritage & Cottage2.jpg", "/composite-Classic Heritage & Cottage3.jpg"],
    features: ["Authentic tongue & groove boarding", "Heritage pewter or antique black handles", "Cottage diamond & Georgian glass"],
  },
  {
    id: "back-utility",
    name: "Back & Utility Security Doors",
    summary: "Sturdy, weather-tight security doors designed for kitchens, side passages and utility rooms.",
    image: "/composite-Back & Utility Security Doors1.jpg",
    images: ["/composite-Back & Utility Security Doors1.jpg", "/composite-Back & Utility Security Doors2.jpg", "/composite-Back & Utility Security Doors3.jpg"],
    features: ["High thermal core", "Anti-tamper hinges", "Tough weather resistant skin"],
  },
];

export const COMPOSITE_DOOR_GLAZING: ProductGlazingItem[] = [
  {
    id: "decorative-bevelled",
    name: "Handcrafted Bevelled Glass",
    summary: "Polished bevelled glass clusters set in zinc or brass caming that glisten in natural daylight.",
    image: "/composite-Front Entrance Doors2.jpg",
    features: ["Bevels enclosed inside triple unit", "Easy wipe-clean external glass", "Intricate light-catching detail"],
  },
  {
    id: "privacy-etched",
    name: "Satin & Etched Privacy Glass",
    summary: "Modern sandblasted and acid-etched glass offering complete privacy while flooding your hallway with light.",
    image: "/composite-Contemporary Urban Collection2.jpg",
    features: ["Smooth satin easy-clean finish", "Protects hallway privacy", "Laminated security option"],
  },
  {
    id: "heritage-stained",
    name: "Heritage Stained & Leaded Glass",
    summary: "Authentic coloured glass inserts recreating classic 1930s, Edwardian and Victorian door aesthetics.",
    image: "/composite-Classic Heritage & Cottage2.jpg",
    features: ["Traditional lead-lined patterns", "Vibrant artisan coloured glass", "Fully draught-sealed"],
  },
];

export const UPVC_DOOR_STYLES: ProductStyleItem[] = [
  {
    id: "french-doors",
    name: "French Doors",
    summary: "Double opening doors with slim sightlines, opening outward to unite home and patio.",
    image: "/upvc-French Doors1.jpg",
    images: ["/upvc-French Doors1.jpg", "/upvc-French Doors2.jpg", "/upvc-French Doors3.jpg"],
    features: ["Both doors open wide", "Shootbolts on slave door", "Master handle multi-point lock"],
  },
  {
    id: "patio-sliding",
    name: "Patio Sliding Doors",
    summary: "Space-saving inline sliding panels on stainless steel tracks that effortlessly glide open.",
    image: "/upvc-Patio Sliding Doors1.jpg",
    images: ["/upvc-Patio Sliding Doors1.jpg", "/upvc-Patio Sliding Doors2.jpg", "/upvc-Patio Sliding Doors3.jpg"],
    features: ["Zero outward swing required", "Huge glass panes for natural light", "Anti-lift security blocks"],
  },
  {
    id: "front-back-upvc",
    name: "Residential Entrance Doors",
    summary: "Durable, low-maintenance front and back doors with reinforced multi-chamber profiles.",
    image: "/upvc-Residential Entrance Doors1.jpg",
    images: ["/upvc-Residential Entrance Doors1.jpg", "/upvc-Residential Entrance Doors2.jpg", "/upvc-Residential Entrance Doors3.jpg"],
    features: ["Never needs painting", "Excellent thermal performance", "High security locking points"],
  },
];

export const UPVC_DOOR_GLAZING: ProductGlazingItem[] = [
  {
    id: "toughened-safety",
    name: "Toughened Safety Glass",
    summary: "Impact-tested safety glass standard on all full-height glazed door panels.",
    image: "/upvc-Patio Sliding Doors2.jpg",
    features: ["5x stronger than regular glass", "Safe granulating break pattern", "Warm-edge spacer bar"],
  },
  {
    id: "argon-thermal",
    name: "Argon Low-E Double Glazing",
    summary: "Argon gas filled double glazing to prevent heat loss through large patio panels.",
    image: "/upvc-French Doors2.jpg",
    features: ["Prevents winter heat escape", "Reflects heat back into room", "Eliminates misting"],
  },
];

export const ALUMINIUM_DOOR_STYLES: ProductStyleItem[] = [
  {
    id: "bifold-doors",
    name: "Bifolding Doors",
    summary: "Concertina folding doors that slide and fold neatly to one side, opening up 90% of the wall aperture.",
    image: "/Aluminium-Bifolding Doors1.jpg",
    images: ["/Aluminium-Bifolding Doors1.jpg", "/Aluminium-Bifolding Doors2.jpg", "/Aluminium-Bifolding Doors3.jpg"],
    features: ["Slim 120mm sightlines", "Heavy-duty stainless steel rollers", "Flush floor threshold options"],
  },
  {
    id: "sliding-doors",
    name: "Panoramic Sliding Doors",
    summary: "Expansive glass panes up to 3 metres wide per panel for uninterrupted garden and landscape views.",
    image: "/Aluminium-Panoramic Sliding Doors1.jpg",
    images: ["/Aluminium-Panoramic Sliding Doors1.jpg", "/Aluminium-Panoramic Sliding Doors2.jpg", "/Aluminium-Panoramic Sliding Doors3.jpg"],
    features: ["Panes up to 3m wide", "Lift-and-slide or inline glide", "Ultra-slim central meeting stiles"],
  },
  {
    id: "grand-entrance",
    name: "Architectural Front Doors",
    summary: "Grand modern front doors with flush hidden hinges, integrated LED lighting and smart entry systems.",
    image: "/Aluminium-Architectural Front Doors1.jpg",
    images: ["/Aluminium-Architectural Front Doors1.jpg", "/Aluminium-Architectural Front Doors2.jpg", "/Aluminium-Architectural Front Doors3.jpg"],
    features: ["Powder coated RAL finishes", "Flush leaf and frame design", "Motorised automatic locking available"],
  },
];

export const ALUMINIUM_DOOR_GLAZING: ProductGlazingItem[] = [
  {
    id: "solar-control",
    name: "Solar Control Glass",
    summary: "Microscopic metal oxide coating that prevents south-facing rooms and bifolds from overheating in summer.",
    image: "/Aluminium-Panoramic Sliding Doors1.jpg",
    features: ["Stops summer overheating", "High light transmission", "Year-round comfort"],
  },
  {
    id: "triple-glaze-alum",
    name: "Acoustic Triple Glazing",
    summary: "Heavy-duty triple glazing offering the maximum thermal insulation and sound barrier.",
    image: "/Aluminium-Panoramic Sliding Doors3.jpg",
    features: ["Unsurpassed soundproofing", "Highest thermal barrier", "Heavy security laminate outer"],
  },
];

export const FASCIAS_ROOFLINE_STYLES: ProductStyleItem[] = [
  {
    id: "fascias-soffits-system",
    name: "Fascias & Soffits Protection",
    summary: "Heavy-duty 18mm load-bearing fascia boards with hidden continuous ventilation soffit strips.",
    image: "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
    images: ["/Fascias-Fascias & Soffits Protection Roofline1.jpg", "/Fascias-Fascias & Soffits Protection Roofline2.jpg", "/Fascias-Fascias & Soffits Protection Roofline3.jpg"],
    features: ["Supports full weight of gutters", "Built-in continuous ventilation", "Rot-proof and maintenance-free"],
  },
  {
    id: "high-flow-guttering",
    name: "Deep-Flow & High Capacity Guttering",
    summary: "Engineered rainwater drainage systems handling high water volumes even in torrential storms.",
    image: "/Fascias-Deep-Flow & High Capacity Guttering Roofline1.jpg",
    images: ["/Fascias-Deep-Flow & High Capacity Guttering Roofline1.jpg", "/Fascias-Deep-Flow & High Capacity Guttering Roofline2.jpg", "/Fascias-Deep-Flow & High Capacity Guttering Roofline3.jpg"],
    features: ["Deepflow & half-round profiles", "Watertight rubber gasket seals", "Available in black, white, grey, cast-effect"],
  },
  {
    id: "exterior-cladding-system",
    name: "Composite & Shiplap Cladding",
    summary: "Weatherproof exterior cladding boards that insulate external walls and never require painting.",
    image: "/Fascias-Composite & Shiplap Cladding Roofline1.jpg",
    images: ["/Fascias-Composite & Shiplap Cladding Roofline1.jpg", "/Fascias-Composite & Shiplap Cladding Roofline2.jpg", "/Fascias-Composite & Shiplap Cladding Roofline3.jpg"],
    features: ["Shiplap & V-groove options", "Realistic woodgrain embossing", "Superior exterior insulation"],
  },
];

export const GUTTERING_ROOFLINE_STYLES: ProductStyleItem[] = [
  {
    id: "fascias-soffits-system",
    name: "Fascias & Soffits Protection",
    summary: "Heavy-duty 18mm load-bearing fascia boards with hidden continuous ventilation soffit strips.",
    image: "/Guttering-Fascias & Soffits Protection Roofline1.jpg",
    images: ["/Guttering-Fascias & Soffits Protection Roofline1.jpg", "/Guttering-Fascias & Soffits Protection Roofline2.jpg", "/Guttering-Fascias & Soffits Protection Roofline3.jpg"],
    features: ["Supports full weight of gutters", "Built-in continuous ventilation", "Rot-proof and maintenance-free"],
  },
  {
    id: "high-flow-guttering",
    name: "Deep-Flow & High Capacity Guttering",
    summary: "Engineered rainwater drainage systems handling high water volumes even in torrential storms.",
    image: "/Guttering-Deep-Flow & High Capacity Guttering Roofline1.jpg",
    images: ["/Guttering-Deep-Flow & High Capacity Guttering Roofline1.jpg", "/Guttering-Deep-Flow & High Capacity Guttering Roofline2.jpg", "/Guttering-Deep-Flow & High Capacity Guttering Roofline3.jpg"],
    features: ["Deepflow & half-round profiles", "Watertight rubber gasket seals", "Available in black, white, grey, cast-effect"],
  },
  {
    id: "exterior-cladding-system",
    name: "Composite & Shiplap Cladding",
    summary: "Weatherproof exterior cladding boards that insulate external walls and never require painting.",
    image: "/Guttering-Composite & Shiplap Cladding Roofline1.jpg",
    images: ["/Guttering-Composite & Shiplap Cladding Roofline1.jpg", "/Guttering-Composite & Shiplap Cladding Roofline2.jpg", "/Guttering-Composite & Shiplap Cladding Roofline3.jpg"],
    features: ["Shiplap & V-groove options", "Realistic woodgrain embossing", "Superior exterior insulation"],
  },
];

export const CLADDING_ROOFLINE_STYLES: ProductStyleItem[] = [
  {
    id: "fascias-soffits-system",
    name: "Fascias & Soffits Protection",
    summary: "Heavy-duty 18mm load-bearing fascia boards with hidden continuous ventilation soffit strips.",
    image: "/Exterior Cladding-Fascias & Soffits Protection Roofline1.jpg",
    images: ["/Exterior Cladding-Fascias & Soffits Protection Roofline1.jpg", "/Exterior Cladding-Fascias & Soffits Protection Roofline2.jpg", "/Exterior Cladding-Fascias & Soffits Protection Roofline3.jpg"],
    features: ["Supports full weight of gutters", "Built-in continuous ventilation", "Rot-proof and maintenance-free"],
  },
  {
    id: "high-flow-guttering",
    name: "Deep-Flow & High Capacity Guttering",
    summary: "Engineered rainwater drainage systems handling high water volumes even in torrential storms.",
    image: "/Exterior Cladding- Deep-Flow & High Capacity Guttering Roofline1.jpg",
    images: ["/Exterior Cladding- Deep-Flow & High Capacity Guttering Roofline1.jpg", "/Exterior Cladding- Deep-Flow & High Capacity Guttering Roofline2.jpg", "/Exterior Cladding- Deep-Flow & High Capacity Guttering Roofline3.jpg"],
    features: ["Deepflow & half-round profiles", "Watertight rubber gasket seals", "Available in black, white, grey, cast-effect"],
  },
  {
    id: "exterior-cladding-system",
    name: "Composite & Shiplap Cladding",
    summary: "Weatherproof exterior cladding boards that insulate external walls and never require painting.",
    image: "/Exterior Cladding-Composite & Shiplap Cladding  Roofline1.jpg",
    images: ["/Exterior Cladding-Composite & Shiplap Cladding  Roofline1.jpg", "/Exterior Cladding-Composite & Shiplap Cladding  Roofline2.jpg", "/Exterior Cladding-Composite & Shiplap Cladding  Roofline3.jpg"],
    features: ["Shiplap & V-groove options", "Realistic woodgrain embossing", "Superior exterior insulation"],
  },
];

export const ROOFLINE_STYLES: ProductStyleItem[] = FASCIAS_ROOFLINE_STYLES;

function defaultStyleItems(category: CategorySlug, slug: string): ProductStyleItem[] {
  if (category === "windows") {
    if (slug === "aluminium-windows" || slug === "triple-glazing") return ALUMINIUM_WINDOW_STYLES;
    if (slug === "timber-windows") return TIMBER_WINDOW_STYLES;
    return UPVC_WINDOW_STYLES;
  }
  if (category === "doors") {
    if (slug === "composite-doors" || slug === "front-doors" || slug === "back-doors") return COMPOSITE_DOOR_STYLES;
    if (slug === "upvc-doors" || slug === "french-doors" || slug === "patio-doors") return UPVC_DOOR_STYLES;
    if (slug === "aluminium-doors" || slug === "bifold-doors" || slug === "sliding-doors") return ALUMINIUM_DOOR_STYLES;
    if (slug === "timber-doors" || slug === "timber-door") return COMPOSITE_DOOR_STYLES;
    return COMPOSITE_DOOR_STYLES;
  }
  if (category === "roofline-cladding") {
    if (slug === "fascias" || slug === "soffits" || slug === "bargeboard" || slug === "roofline-accessories") return FASCIAS_ROOFLINE_STYLES;
    if (slug === "guttering" || slug === "downpipes") return GUTTERING_ROOFLINE_STYLES;
    if (slug === "cladding" || slug === "exterior-cladding") return CLADDING_ROOFLINE_STYLES;
    return FASCIAS_ROOFLINE_STYLES;
  }
  return [];
}

function defaultGlazingItems(category: CategorySlug, slug: string): ProductGlazingItem[] {
  if (category === "windows") return WINDOW_GLAZING;
  if (category === "doors") {
    if (slug === "composite-doors" || slug === "timber-doors" || slug === "timber-door") return COMPOSITE_DOOR_GLAZING;
    if (slug === "upvc-doors") return UPVC_DOOR_GLAZING;
    if (slug === "aluminium-doors") return ALUMINIUM_DOOR_GLAZING;
    return COMPOSITE_DOOR_GLAZING;
  }
  return [];
}

/* ---------- Product builder ---------- */

type ProductSeed = Pick<Product, "slug" | "name" | "summary" | "intro" | "image" | "styles" | "specs"> & {
  shortName?: string;
  benefits: [string, string][];
  gallery?: (ImageKey | string)[];
  popular?: boolean;
  extraFaqs?: Faq[];
  styleItems?: ProductStyleItem[];
  glazingItems?: ProductGlazingItem[];
};

function build(category: CategorySlug, base: typeof WINDOW_BASE, seed: ProductSeed): Product {
  const fallbackGallery: Record<CategorySlug, (ImageKey | string)[]> = {
    windows: ["windows", "interiorWindows", "traditionalHome", "heroHome"],
    doors: ["frontDoor", "bifoldDoors", "heroHome", "afterHome"],
    "roofline-cladding": [
      "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
      "/Exterior Cladding-Composite & Shiplap Cladding  Roofline1.jpg",
      "/Guttering-Deep-Flow & High Capacity Guttering Roofline1.jpg",
      "afterHome",
    ],
  };
  const gallery = seed.gallery ?? fallbackGallery[category];
  return {
    slug: seed.slug,
    name: seed.name,
    shortName: seed.shortName,
    category,
    summary: seed.summary,
    intro: seed.intro,
    image: seed.image,
    gallery: [seed.image, ...gallery.filter((g) => g !== seed.image)].slice(0, 4),
    benefits: seed.benefits.map(([title, text]) => ({ title, text })),
    styles: seed.styles,
    materials: base.materials,
    colours: base.colours,
    specs: seed.specs,
    installation: base.installation,
    maintenance: base.maintenance,
    faqs: [...(seed.extraFaqs ?? []), ...base.faqs],
    popular: seed.popular,
    styleItems: seed.styleItems ?? defaultStyleItems(category, seed.slug),
    glazingItems: seed.glazingItems ?? defaultGlazingItems(category, seed.slug),
  };
}

const w = (s: ProductSeed) => build("windows", WINDOW_BASE, s);
const d = (s: ProductSeed) => build("doors", DOOR_BASE, s);
const r = (s: ProductSeed) => build("roofline-cladding", ROOF_BASE, s);

const windowSpecs = (u: string, extra: [string, string][] = []): Spec[] => {
  const rows: [string, string][] = [
    ["Energy rating", "Up to A++"],
    ["Whole-window U-value", u],
    ["Glazing", "Double or triple, argon filled"],
    ["Locking", "Multi-point, shootbolt"],
    ["Guarantee", "10 years (demo — confirm terms)"],
    ...extra,
  ];
  return rows.map(([label, value]) => ({ label, value }));
};

const doorSpecs = (thickness?: string, extra: [string, string][] = []): Spec[] => {
  const rows: [string, string][] = [
    ...(thickness && thickness !== "44 – 48 mm" ? [["Door thickness", thickness] as [string, string]] : []),
    ["Locking", "Multi-point with anti-snap cylinder"],
    ["Threshold", "Low or standard"],
    ["Glazing", "Toughened, laminated options"],
    ["Guarantee", "10 years (demo — confirm terms)"],
    ...extra,
  ];
  return rows.map(([label, value]) => ({ label, value }));
};

const specsOf = (pairs: [string, string][]): Spec[] => pairs.map(([label, value]) => ({ label, value }));

export const PRODUCTS: Product[] = [
  // WINDOWS
  w({
    slug: "upvc-windows",
    name: "uPVC Windows",
    shortName: "uPVC",
    summary: "Thermally efficient, low-maintenance frames in a wide choice of colours.",
    intro:
      "Our uPVC windows combine multi-chambered profiles with high-performance glazing to keep heat in and noise out. They never need painting and come in finishes that range from classic white to realistic woodgrain.",
    image: "/upvc-Casement Window1.jpg",
    gallery: [
      "/upvc-Casement Window1.jpg",
      "/upvc-Flush Casement Window1.jpg",
      "/upvc-Bay Window1.jpg",
      "/upvc-Sash Window1.jpg",
      "/upvc-Tilt & Turn Window1.jpg",
    ],
    styles: ["Casement", "Flush casement", "Tilt & turn", "Bay", "Sash"],
    specs: windowSpecs("From 1.2 W/m²K", [["Profile depth", "70 mm"]]),
    benefits: [
      ["Energy efficient", "Multi-chamber profiles and warm-edge spacers reduce heat loss."],
      ["Low maintenance", "Never rot, flake or need repainting."],
      ["Secure by design", "Multi-point locks and internally beaded glass."],
      ["Great value", "Premium performance at an accessible price."],
    ],
  }),
  w({
    slug: "aluminium-windows",
    name: "Aluminium Windows",
    shortName: "Aluminium",
    summary: "Ultra-slim sightlines and contemporary style with exceptional strength.",
    intro:
      "Aluminium lets us build larger panes with slimmer frames, flooding your rooms with light. Thermally broken profiles deliver modern energy performance with a crisp architectural look.",
    image: "/Aluminium-Casement Windows1.jpg",
    gallery: [
      "/Aluminium-Casement Windows1.jpg",
      "/Aluminium-Flush Casement Windows1.jpg",
      "/Aluminium-Bay Window1.jpg",
      "/Aluminium-Sash Window1.jpg",
      "/Aluminium-Tilt & Turn Windows1.jpg",
    ],
    styles: ["Casement", "Flush casement", "Tilt & turn", "Fixed picture", "Corner"],
    specs: windowSpecs("From 1.3 W/m²K", [["Finish", "Polyester powder coat"]]),
    benefits: [
      ["Slim sightlines", "More glass, less frame, more natural light."],
      ["Built to last", "Strong, durable and corrosion resistant."],
      ["Any colour", "Hundreds of powder-coated RAL colours."],
      ["Modern design", "Clean lines that suit contemporary homes."],
    ],
  }),
  w({
    slug: "timber-windows",
    name: "Engineered Timber Windows",
    shortName: "Engineered timber",
    summary: "The natural warmth of engineered timber with modern performance.",
    intro:
      "Crafted from sustainably sourced, engineered timber, these windows bring authentic character to period and contemporary homes alike, with factory-applied finishes that protect for years.",
    image: "timberWindows",
    styles: ["Casement", "Flush casement", "Sliding sash", "Fixed"],
    specs: windowSpecs("From 1.2 W/m²K", [["Timber", "Engineered, FSC-sourced (confirm)"]]),
    benefits: [
      ["Authentic character", "Real timber grain and traditional detailing."],
      ["Sustainable", "A natural, renewable material."],
      ["Long-lasting finish", "Factory-applied microporous paint or stain."],
      ["Heritage friendly", "Ideal for period and conservation properties."],
    ],
  }),
  w({
    slug: "casement-windows",
    name: "Casement Windows",
    shortName: "Casement",
    summary: "The versatile, side-hinged classic that suits almost any home.",
    intro:
      "Casement windows are the most popular window style for good reason: simple, secure and endlessly configurable with top-hung, side-hung and fixed sashes.",
    image: "/upvc-Casement Window1.jpg",
    gallery: ["/upvc-Casement Window1.jpg", "/upvc-Casement Window2.jpg", "/upvc-Casement Window3.jpg"],
    styles: ["Side hung", "Top hung", "Fixed light", "Combination"],
    specs: windowSpecs("From 1.2 W/m²K"),
    benefits: [
      ["Versatile", "Countless sash configurations to suit every room."],
      ["Easy ventilation", "Wide openings for fresh air."],
      ["Fire escape options", "Egress hinges available for upper floors."],
      ["Cost effective", "Excellent performance for the price."],
    ],
  }),
  w({
    slug: "flush-casement-windows",
    name: "Flush Casement Windows",
    shortName: "Flush casement",
    summary: "Sashes that sit perfectly flush with the frame for a refined, timber-style look.",
    intro:
      "Inspired by traditional timber joinery, flush casements give a seamless finish inside and out, complete with authentic mechanical joints and decorative hinges.",
    image: "/upvc-Flush Casement Window1.jpg",
    gallery: ["/upvc-Flush Casement Window1.jpg", "/upvc-Flush Casement Window2.jpg", "/upvc-Flush Casement Window3.jpg"],
    styles: ["Side hung", "Top hung", "Georgian bar", "Fixed"],
    specs: windowSpecs("From 1.2 W/m²K", [["Joints", "Mechanical, timber-style"]]),
    benefits: [
      ["Refined look", "A sleek flush finish with no overlapping sash."],
      ["Heritage detailing", "Authentic joints and butt hinges."],
      ["Warm & quiet", "High-performance glazing as standard."],
      ["Low maintenance", "All the charm of timber without the upkeep."],
    ],
  }),
  w({
    slug: "sliding-sash-windows",
    name: "Sash Windows (Sliding Sash)",
    shortName: "Sash",
    summary: "Timeless vertical sliders, faithfully recreated for period homes.",
    intro:
      "Our sliding sash windows recreate the elegance of Georgian and Victorian styles with modern balances, slim meeting rails and tilt-in sashes for safe, easy cleaning.",
    image: "/upvc-Sash Window1.jpg",
    gallery: ["/upvc-Sash Window1.jpg", "/upvc-Sash Window2.jpg", "/upvc-Sash Window3.jpg"],
    styles: ["Georgian", "Victorian", "Edwardian", "Horned"],
    specs: windowSpecs("From 1.3 W/m²K", [["Operation", "Spiral balance, tilt-in"]]),
    benefits: [
      ["Period elegance", "Authentic proportions and run-through horns."],
      ["Easy to clean", "Tilt-in sashes for safe cleaning from inside."],
      ["Draught-free", "Brush-pile seals stop rattles and draughts."],
      ["Conservation ready", "Suitable for many conservation areas."],
    ],
  }),
  w({
    slug: "bay-windows",
    name: "Bay Windows",
    shortName: "Bay",
    summary: "Add space, light and kerb appeal with a projecting bay or bow.",
    intro:
      "Bay and bow windows extend your room outward, creating a bright seating nook and a striking feature on the outside of your home.",
    image: "/upvc-Bay Window1.jpg",
    gallery: ["/upvc-Bay Window1.jpg", "/upvc-Bay Window2.jpg", "/upvc-Bay Window3.jpg"],
    styles: ["Box bay", "Splayed bay", "Bow", "Oriel"],
    specs: windowSpecs("From 1.2 W/m²K", [["Structure", "Reinforced bay poles"]]),
    benefits: [
      ["More space", "Projects outward to enlarge your room."],
      ["Panoramic views", "Light from three directions."],
      ["Kerb appeal", "A signature feature for your façade."],
      ["Structurally sound", "Engineered support for long-term stability."],
    ],
  }),
  w({
    slug: "tilt-and-turn-windows",
    name: "Tilt & Turn Windows",
    shortName: "Tilt & turn",
    summary: "Two ways to open: tilt for ventilation, turn for full access.",
    intro:
      "A European favourite, tilt and turn windows tilt inward for secure ventilation and swing fully open for cleaning or emergency escape — ideal for high-rise and modern homes.",
    image: "/upvc-Tilt & Turn Window1.jpg",
    gallery: ["/upvc-Tilt & Turn Window1.jpg", "/upvc-Tilt & Turn Window2.jpg", "/upvc-Tilt & Turn Window3.jpg"],
    styles: ["Single", "Double", "Tilt-before-turn"],
    specs: windowSpecs("From 1.1 W/m²K", [["Hardware", "Concealed tilt & turn gear"]]),
    benefits: [
      ["Dual opening", "Ventilate or open fully with one handle."],
      ["Clean from inside", "Ideal for upper floors and apartments."],
      ["Child-safe venting", "Secure tilt position."],
      ["Excellent seals", "Compression seals for superb weatherproofing."],
    ],
  }),
  w({
    slug: "double-glazing",
    name: "Double Glazing",
    shortName: "Double glazing",
    summary: "Two panes of glass for a warmer, quieter home and lower energy bills.",
    intro:
      "Our double-glazed units use low-emissivity coatings, argon gas and warm-edge spacers to deliver outstanding thermal performance at a sensible price.",
    image: "doubleGlazing",
    styles: ["Clear", "Obscure", "Acoustic", "Self-cleaning", "Solar control"],
    specs: specsOf([
      ["Unit thickness", "28 mm"],
      ["Centre-pane U-value", "1.1 W/m²K"],
      ["Gas fill", "Argon"],
      ["Spacer", "Warm edge"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Warmer rooms", "Reduces heat loss through glass."],
      ["Lower bills", "Less energy needed to heat your home."],
      ["Quieter", "Noticeably reduces outside noise."],
      ["Less condensation", "Warmer inner pane reduces misting."],
    ],
  }),
  w({
    slug: "triple-glazing",
    name: "Triple Glazing",
    shortName: "Triple glazing",
    summary: "Three panes for maximum warmth and acoustic insulation.",
    intro:
      "For homes in exposed or noisy locations, triple glazing adds a third pane and second gas cavity for the very best thermal and acoustic performance.",
    image: "tripleGlazing",
    styles: ["Clear", "Acoustic", "Obscure", "Self-cleaning"],
    specs: specsOf([
      ["Unit thickness", "44 mm"],
      ["Centre-pane U-value", "0.6 W/m²K"],
      ["Gas fill", "Argon or krypton"],
      ["Spacer", "Warm edge"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Maximum warmth", "Our best thermal performance."],
      ["Superior acoustics", "Ideal near roads, railways and airports."],
      ["Future-proof", "Exceeds current building standards."],
      ["Comfort", "Eliminates cold spots near windows."],
    ],
  }),

  // DOORS
  d({
    slug: "front-doors",
    name: "Front Doors",
    shortName: "Front doors",
    summary: "Make an entrance with a secure, beautifully designed front door.",
    intro:
      "Your front door sets the tone for your whole home. Choose from contemporary and traditional designs, dozens of colours, glazing and hardware, all built around a high-security core.",
    image: "/composite-Front Entrance Doors1.jpg",
    gallery: ["/composite-Front Entrance Doors1.jpg", "/composite-Front Entrance Doors2.jpg", "/composite-Front Entrance Doors3.jpg"],
    styles: ["Contemporary", "Traditional", "Cottage", "Georgian", "Art deco"],
    specs: doorSpecs("44 – 70 mm"),
    benefits: [
      ["High security", "Multi-point locking and anti-snap cylinders."],
      ["Thermally efficient", "Insulated cores keep warmth in."],
      ["Endless choice", "Styles, colours, glass and furniture to suit you."],
      ["Built to last", "Weather-resistant, colour-fast finishes."],
    ],
  }),
  d({
    slug: "back-doors",
    name: "Back Doors",
    shortName: "Back doors",
    summary: "Practical, secure and stylish doors for garden and side entrances.",
    intro:
      "Back doors take more knocks than most. Ours are designed for everyday durability, strong security and easy access to your garden.",
    image: "/composite-Back & Utility Security Doors1.jpg",
    gallery: ["/composite-Back & Utility Security Doors1.jpg", "/composite-Back & Utility Security Doors2.jpg", "/composite-Back & Utility Security Doors3.jpg"],
    styles: ["Half glazed", "Fully glazed", "Solid", "Stable"],
    specs: doorSpecs(undefined),
    benefits: [
      ["Tough & durable", "Made for heavy daily use."],
      ["Secure", "Same high-security locking as our front doors."],
      ["Let in light", "Generous glazing options."],
      ["Low threshold", "Easy step-free access available."],
    ],
  }),
  d({
    slug: "composite-doors",
    name: "Composite Doors",
    shortName: "Composite",
    summary: "The look of timber with the strength of a solid insulated core.",
    intro:
      "Composite doors combine a GRP skin with a solid, insulated core to create a door that looks like painted timber but is far stronger, warmer and lower maintenance.",
    image: "/composite-Front Entrance Doors1.jpg",
    gallery: [
      "/composite-Front Entrance Doors1.jpg",
      "/composite-Contemporary Urban Collection1.jpg",
      "/composite-Classic Heritage & Cottage1.jpg",
      "/composite-Back & Utility Security Doors1.jpg",
    ],
    styles: ["Contemporary", "Traditional", "Cottage", "Stable"],
    specs: doorSpecs(undefined, [["Skin", "Glass-reinforced plastic"]]),
    benefits: [
      ["Timber look", "Authentic woodgrain texture."],
      ["Solid core", "Robust and highly insulating."],
      ["Colour-fast", "Won’t fade, warp or crack."],
      ["Low maintenance", "Just wipe clean."],
    ],
  }),
  d({
    slug: "upvc-doors",
    name: "uPVC Doors",
    shortName: "uPVC",
    summary: "Reliable, affordable doors with excellent weather performance.",
    intro:
      "uPVC doors offer outstanding value with reinforced frames, sculpted panels and a wide range of glazing — ideal for front, back and side entrances.",
    image: "/upvc-Residential Entrance Doors1.jpg",
    gallery: ["/upvc-Residential Entrance Doors1.jpg", "/upvc-French Doors1.jpg", "/upvc-Patio Sliding Doors1.jpg"],
    styles: ["Panel", "Half glazed", "Fully glazed", "Stable"],
    specs: doorSpecs("44 mm", [["Reinforcement", "Galvanised steel"]]),
    benefits: [
      ["Affordable", "Excellent value for money."],
      ["Weatherproof", "Fully sealed against wind and rain."],
      ["Low maintenance", "No painting required."],
      ["Secure", "Multi-point locking as standard."],
    ],
  }),
  d({
    slug: "aluminium-doors",
    name: "Aluminium Doors",
    shortName: "Aluminium",
    summary: "Architectural entrance doors with flush panels and statement handles.",
    intro:
      "Aluminium entrance doors deliver a bold, modern statement with flush panels, full-length bar handles and slim sightlines — engineered for strength and stability.",
    image: "/Aluminium-Architectural Front Doors1.jpg",
    gallery: ["/Aluminium-Architectural Front Doors1.jpg", "/Aluminium-Bifolding Doors1.jpg", "/Aluminium-Panoramic Sliding Doors1.jpg"],
    styles: ["Flush panel", "Glazed panel", "Side light", "Pivot-style"],
    specs: doorSpecs("70 mm", [["Finish", "Powder coat, any RAL"]]),
    benefits: [
      ["Statement design", "Flush, clean, contemporary lines."],
      ["Exceptional strength", "Ideal for large openings."],
      ["Any colour", "Powder coated in any RAL shade."],
      ["Secure", "Advanced locking with keyless options."],
    ],
  }),
  d({
    slug: "french-doors",
    name: "French Doors",
    shortName: "French",
    summary: "Elegant double doors that open your home to the garden.",
    intro:
      "French doors open fully outward or inward to connect rooms with your garden, with optional side panels to maximise light.",
    image: "/upvc-French Doors1.jpg",
    gallery: ["/upvc-French Doors1.jpg", "/upvc-French Doors2.jpg", "/upvc-French Doors3.jpg"],
    styles: ["Classic", "Georgian bar", "With side panels", "Inward opening"],
    specs: doorSpecs("44 – 70 mm"),
    benefits: [
      ["Full opening", "Both doors open for wide access."],
      ["Timeless style", "Suits traditional and modern homes."],
      ["Light filled", "Large glazed panels."],
      ["Secure", "Shootbolts and multi-point locks."],
    ],
  }),
  d({
    slug: "patio-doors",
    name: "Patio Doors",
    shortName: "Patio",
    summary: "Large sliding glass doors for uninterrupted garden views.",
    intro:
      "Our patio doors glide effortlessly on precision rollers, giving you wide, uninterrupted views and easy access to outdoor living.",
    image: "/upvc-Patio Sliding Doors1.jpg",
    gallery: ["/upvc-Patio Sliding Doors1.jpg", "/upvc-Patio Sliding Doors2.jpg", "/upvc-Patio Sliding Doors3.jpg"],
    styles: ["2-pane", "3-pane", "4-pane", "Lift & slide"],
    specs: doorSpecs("70 mm frame", [["Max width", "Up to 6 m (design dependent)"]]),
    benefits: [
      ["Expansive views", "Large panes with slim interlocks."],
      ["Space saving", "Sliding panels don’t swing into the room."],
      ["Smooth operation", "Precision stainless rollers."],
      ["Secure", "Anti-lift blocks and hook locks."],
    ],
  }),
  d({
    slug: "sliding-doors",
    name: "Sliding Doors",
    shortName: "Sliding",
    summary: "Minimal-frame sliding doors for modern open-plan living.",
    intro:
      "Our premium sliding doors feature ultra-slim interlocks and flush thresholds so the boundary between inside and out practically disappears.",
    image: "/Aluminium-Panoramic Sliding Doors1.jpg",
    gallery: ["/Aluminium-Panoramic Sliding Doors1.jpg", "/Aluminium-Panoramic Sliding Doors2.jpg", "/Aluminium-Panoramic Sliding Doors3.jpg"],
    styles: ["Minimal frame", "Corner slider", "Pocket", "Multi-track"],
    specs: doorSpecs("Slim aluminium", [["Interlock", "From 35 mm"]]),
    benefits: [
      ["Ultra-slim", "Minimal interlocks for maximum glass."],
      ["Flush thresholds", "Seamless indoor–outdoor flow."],
      ["Large panels", "Panes up to 3 m tall (design dependent)."],
      ["Effortless", "Glides at the touch of a hand."],
    ],
  }),
  d({
    slug: "bifold-doors",
    name: "Bifold Doors",
    shortName: "Bifold",
    summary: "Fold back an entire wall and bring the garden inside.",
    intro:
      "Bifold doors concertina neatly to one or both sides, opening up to 90% of the aperture and transforming the way you use your home and garden.",
    image: "/Aluminium-Bifolding Doors1.jpg",
    gallery: ["/Aluminium-Bifolding Doors1.jpg", "/Aluminium-Bifolding Doors2.jpg", "/Aluminium-Bifolding Doors3.jpg"],
    styles: ["2-pane", "3-pane", "4-pane", "5+ pane", "Corner bifold"],
    specs: doorSpecs("Aluminium or uPVC", [["Opening", "Up to 90% of aperture"]]),
    benefits: [
      ["Wide openings", "Fold back almost the entire wall."],
      ["Traffic door", "Everyday access without opening every panel."],
      ["Flexible configurations", "Open left, right or split."],
      ["Low thresholds", "Seamless transition to your patio."],
    ],
  }),
  d({
    slug: "timber-doors",
    name: "Timber Doors",
    shortName: "Timber door",
    summary: "Natural warmth, classic joinery craftsmanship and modern multi-point security.",
    intro:
      "Crafted from sustainably sourced engineered hardwoods, our timber doors bring timeless architectural dignity and natural warmth to your home. Precision multi-layer lamination prevents warping, while factory-applied microporous finishes provide enduring protection.",
    image: "/composite-Classic Heritage & Cottage1.jpg",
    gallery: ["/composite-Classic Heritage & Cottage1.jpg", "/composite-Classic Heritage & Cottage2.jpg", "/composite-Classic Heritage & Cottage3.jpg"],
    styles: ["Cottage tongue & groove", "Traditional 4-panel", "Georgian glazed", "Victorian entrance", "Stable door"],
    specs: doorSpecs("56 – 68 mm", [
      ["Timber", "Engineered European Oak or FSC Hardwood"],
      ["Core", "Multi-layer warp-resistant laminated core"],
      ["Finish", "Factory microporous paint or natural stain"],
      ["Locking", "Multi-point hook & deadbolt with anti-snap cylinder"],
    ]),
    benefits: [
      ["Authentic character", "Real hardwood grain and traditional heritage craftsmanship."],
      ["Multi-layer engineered core", "Eliminates warping, seasonal sticking and draughts."],
      ["Natural thermal barrier", "Exceptional insulation with warm, draught-proof perimeter seals."],
      ["Heritage compliant", "Ideal for conservation areas and period homes."],
    ],
  }),

  // ROOFLINE
  r({
    slug: "fascias",
    name: "Fascias",
    shortName: "Fascias",
    summary: "Durable boards that protect your rafters and support your guttering.",
    intro:
      "Fascia boards run along the base of your roof, protecting the timber and providing a strong mounting for gutters. Ours never rot, flake or need painting.",
    image: "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
    gallery: [
      "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
      "/Fascias-Fascias & Soffits Protection Roofline2.jpg",
      "/Fascias-Fascias & Soffits Protection Roofline3.jpg",
    ],
    styles: ["Square edge", "Ogee", "Bullnose"],
    specs: specsOf([
      ["Material", "Cellular uPVC"],
      ["Thickness", "Up to 18 mm"],
      ["Finish", "Smooth or woodgrain"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Protects timber", "Seals rafter ends from the weather."],
      ["Never paint again", "Colour-fast finishes."],
      ["Strong", "Supports heavy guttering."],
      ["Smart look", "Instant kerb-appeal lift."],
    ],
  }),
  r({
    slug: "soffits",
    name: "Soffits",
    shortName: "Soffits",
    summary: "Ventilated boards that close the gap beneath your roof overhang.",
    intro:
      "Soffits keep birds and pests out of your loft while allowing vital ventilation to reduce condensation and protect your roof timbers.",
    image: "/Fascias-Fascias & Soffits Protection Roofline2.jpg",
    gallery: [
      "/Fascias-Fascias & Soffits Protection Roofline2.jpg",
      "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
      "/Fascias-Fascias & Soffits Protection Roofline3.jpg",
    ],
    styles: ["Flat", "Hollow vented", "V-groove"],
    specs: specsOf([
      ["Material", "uPVC"],
      ["Ventilation", "10 mm or 25 mm continuous"],
      ["Finish", "Smooth or woodgrain"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Ventilation", "Helps prevent loft condensation."],
      ["Pest protection", "Keeps out birds and insects."],
      ["Neat finish", "Clean lines under the eaves."],
      ["Low maintenance", "Simply wipe clean."],
    ],
  }),
  r({
    slug: "guttering",
    name: "Guttering",
    shortName: "Guttering",
    summary: "High-capacity guttering that carries rainwater safely away.",
    intro:
      "Our seamless-look guttering systems are designed to handle heavy downpours, with secure joints and brackets to prevent leaks and overflow.",
    image: "/Guttering-Deep-Flow & High Capacity Guttering Roofline1.jpg",
    gallery: [
      "/Guttering-Deep-Flow & High Capacity Guttering Roofline1.jpg",
      "/Guttering-Deep-Flow & High Capacity Guttering Roofline2.jpg",
      "/Guttering-Deep-Flow & High Capacity Guttering Roofline3.jpg",
    ],
    styles: ["Half round", "Square", "Ogee", "Deep flow"],
    specs: specsOf([
      ["Profiles", "Half round, square, ogee, deep flow"],
      ["Capacity", "Up to 2.3 l/s (deep flow)"],
      ["Material", "uPVC or aluminium"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Prevents damp", "Keeps water away from walls and foundations."],
      ["Leak-free joints", "Secure seals throughout."],
      ["Matching colours", "Coordinated with fascias."],
      ["Durable", "UV-stable and impact resistant."],
    ],
  }),
  r({
    slug: "bargeboard",
    name: "Bargeboard",
    shortName: "Bargeboard",
    summary: "Decorative and protective gable end boards that shield your roof timbers from driving rain.",
    intro:
      "Our low-maintenance uPVC and composite bargeboards protect the exposed gables and verges of your home. Engineered to withstand high winds and driving rain, they eliminate the need for hazardous high-level repainting and rot repair.",
    image: "/Fascias-Fascias & Soffits Protection Roofline3.jpg",
    gallery: [
      "/Fascias-Fascias & Soffits Protection Roofline3.jpg",
      "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
      "/Fascias-Fascias & Soffits Protection Roofline2.jpg",
    ],
    styles: ["Square edge", "Bullnose", "Decorative sculptured", "Castellated", "Box bargeboard"],
    specs: specsOf([
      ["Material", "Cellular uPVC / Composite"],
      ["Thickness", "Up to 18 mm heavy-duty board"],
      ["Fixings", "Stainless steel polytop pins"],
      ["Finish", "Smooth gloss or embossed woodgrain"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Gable end protection", "Shields the most weather-exposed apex of your roof."],
      ["Never paint again", "UV-stabilised cellular core will never rot or flake."],
      ["Enhanced kerb appeal", "Sharp, clean rooflines that frame your home’s architecture."],
      ["Storm secure", "Deep-penetration fixings withstand severe coastal & gale winds."],
    ],
  }),
  r({
    slug: "downpipes",
    name: "Downpipes",
    shortName: "Downpipes",
    summary: "Matching downpipes that complete your rainwater system.",
    intro:
      "Downpipes carry water from your guttering to the drain. We supply round and square profiles to match your gutters perfectly.",
    image: "downpipes",
    styles: ["Round", "Square", "Cast-iron effect"],
    specs: specsOf([
      ["Diameter", "68 mm round / 65 mm square"],
      ["Material", "uPVC or aluminium"],
      ["Fixings", "Concealed clips"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Efficient drainage", "Sized to match your gutters."],
      ["Discreet", "Concealed fixings."],
      ["Coordinated", "Colour-matched to your roofline."],
      ["Durable", "Won’t rust or crack."],
    ],
  }),
  r({
    slug: "roofline-accessories",
    name: "Roofline Accessories",
    shortName: "Accessories",
    summary: "Dry verge, eaves protection and vents for a complete, weatherproof finish.",
    intro:
      "Complete your roofline with dry verge systems, eaves protection trays, bird combs and ventilation products that protect your roof for years to come.",
    image: "rooflineAccessories",
    styles: ["Dry verge", "Eaves protection", "Bird combs", "Over-fascia vents"],
    specs: specsOf([
      ["Dry verge", "Mortar-free, mechanically fixed"],
      ["Eaves tray", "Prevents felt rot"],
      ["Vents", "Continuous airflow"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Mortar free", "No more crumbling verge mortar."],
      ["Full protection", "Seals every weak point."],
      ["Ventilation", "Keeps your loft dry."],
      ["Tidy finish", "Neat, uniform look."],
    ],
  }),
  r({
    slug: "cladding",
    name: "Cladding",
    shortName: "Cladding",
    summary: "Transform your façade with low-maintenance timber-effect cladding.",
    intro:
      "Our composite and uPVC cladding gives your home a striking contemporary look while adding a protective, weatherproof layer that never needs staining.",
    image: "/Exterior Cladding-Composite & Shiplap Cladding  Roofline1.jpg",
    gallery: [
      "/Exterior Cladding-Composite & Shiplap Cladding  Roofline1.jpg",
      "/Exterior Cladding-Composite & Shiplap Cladding  Roofline2.jpg",
      "/Exterior Cladding-Composite & Shiplap Cladding  Roofline3.jpg",
      "afterHome",
    ],
    styles: ["Shiplap", "Tongue & groove", "Board & batten", "Vertical"],
    specs: specsOf([
      ["Material", "Composite or uPVC"],
      ["Board width", "150 – 200 mm"],
      ["Fire rating", "Ask your consultant (confirm)"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Modern look", "Timber character without the upkeep."],
      ["Weatherproof", "Protects walls from the elements."],
      ["Colour-fast", "No staining or painting."],
      ["Versatile", "Ideal for homes and garden rooms."],
    ],
  }),
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string) {
  const allowed = (CATEGORY_GROUPS[slug as CategorySlug] ?? []).flatMap((g) => g.productSlugs);
  return PRODUCTS.filter((p) => p.category === slug && (allowed.length === 0 || allowed.includes(p.slug)));
}

export function getProduct(category: string, slug: string) {
  if (slug === "exterior-cladding") slug = "cladding";
  if (slug === "timber-door") slug = "timber-doors";
  return PRODUCTS.find((p) => p.category === category && p.slug === slug);
}

export type CategoryGroup = {
  id: string;
  name: string;
  description: string;
  image: ImageKey | string;
  productSlugs: string[];
};

export const CATEGORY_GROUPS: Record<CategorySlug, CategoryGroup[]> = {
  windows: [
    {
      id: "materials",
      name: "Window Materials",
      description: "Thermally broken aluminium, durable uPVC and engineered timber frames.",
      image: "/upvc-Casement Window1.jpg",
      productSlugs: ["upvc-windows", "aluminium-windows", "timber-windows"],
    },
  ],
  doors: [
    {
      id: "materials",
      name: "Door Materials",
      description: "High-security composite, durable low-maintenance uPVC, architectural aluminium and authentic timber.",
      image: "/composite-Front Entrance Doors1.jpg",
      productSlugs: ["composite-doors", "upvc-doors", "aluminium-doors", "timber-doors"],
    },
  ],
  "roofline-cladding": [
    {
      id: "roofline-cladding",
      name: "Roofline Types",
      description: "Maintenance-free fascias, soffits, high-capacity guttering, bargeboard and exterior cladding.",
      image: "/Fascias-Fascias & Soffits Protection Roofline1.jpg",
      productSlugs: ["fascias", "soffits", "guttering", "bargeboard", "cladding"],
    },
  ],
};

export function getCategoryGroups(categorySlug: CategorySlug): {
  id: string;
  name: string;
  description: string;
  image: ImageKey | string;
  products: Product[];
}[] {
  const groups = CATEGORY_GROUPS[categorySlug] ?? [];
  return groups.map((g) => ({
    id: g.id,
    name: g.name,
    description: g.description,
    image: g.image,
    products: g.productSlugs.map((slug) => getProduct(categorySlug, slug)!).filter(Boolean),
  }));
}

export function getProductGroup(productSlug: string): { group: CategoryGroup; category: CategorySlug } | undefined {
  for (const [catSlug, groups] of Object.entries(CATEGORY_GROUPS) as [CategorySlug, CategoryGroup[]][]) {
    for (const group of groups) {
      if (group.productSlugs.includes(productSlug)) {
        return { group, category: catSlug };
      }
    }
  }
  return undefined;
}

export function getRelatedProducts(product: Product, count = 3) {
  const sameGroup = getProductGroup(product.slug);
  const pool = sameGroup
    ? PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug).sort((a, b) => {
        const aSame = sameGroup.group.productSlugs.includes(a.slug) ? 1 : 0;
        const bSame = sameGroup.group.productSlugs.includes(b.slug) ? 1 : 0;
        return bSame - aSame;
      })
    : PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug);
  return pool.slice(0, count);
}

/** The headline product tiles shown across the site, strictly matching material types. */
export const HOME_CATEGORY_TILES: { label: string; category: CategorySlug; product: string; image: ImageKey | string }[] = [
  // Windows
  { label: "uPVC Windows", category: "windows", product: "upvc-windows", image: "/upvc-Casement Window1.jpg" },
  { label: "Aluminium Windows", category: "windows", product: "aluminium-windows", image: "/Aluminium-Casement Windows1.jpg" },
  { label: "Timber Windows", category: "windows", product: "timber-windows", image: "timberWindows" },

  // Doors
  { label: "Composite Doors", category: "doors", product: "composite-doors", image: "/composite-Front Entrance Doors1.jpg" },
  { label: "uPVC Doors", category: "doors", product: "upvc-doors", image: "/upvc-Residential Entrance Doors1.jpg" },
  { label: "Aluminium Doors", category: "doors", product: "aluminium-doors", image: "/Aluminium-Architectural Front Doors1.jpg" },
  { label: "Timber Doors", category: "doors", product: "timber-doors", image: "/composite-Classic Heritage & Cottage1.jpg" },

  // Roofline
  { label: "Fascias", category: "roofline-cladding", product: "fascias", image: "/Fascias-Fascias & Soffits Protection Roofline1.jpg" },
  { label: "Soffits", category: "roofline-cladding", product: "soffits", image: "/Fascias-Fascias & Soffits Protection Roofline2.jpg" },
  { label: "Guttering", category: "roofline-cladding", product: "guttering", image: "/Guttering-Deep-Flow & High Capacity Guttering Roofline1.jpg" },
  { label: "Bargeboard", category: "roofline-cladding", product: "bargeboard", image: "/Fascias-Fascias & Soffits Protection Roofline3.jpg" },
  { label: "Cladding", category: "roofline-cladding", product: "cladding", image: "/Exterior Cladding-Composite & Shiplap Cladding  Roofline1.jpg" },
];
