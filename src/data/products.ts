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

export type Product = {
  slug: string;
  name: string;
  shortName?: string | undefined;
  category: CategorySlug;
  summary: string;
  intro: string;
  image: ImageKey;
  gallery: ImageKey[];
  benefits: { title: string; text: string }[];
  styles: string[];
  materials: string[];
  colours: Colour[];
  specs: Spec[];
  installation: string[];
  maintenance: string[];
  faqs: Faq[];
  popular?: boolean | undefined;
};

export type CategorySlug = "windows" | "doors" | "living-spaces" | "garage-doors" | "roofline-cladding";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: ImageKey;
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
    image: "windows",
    highlights: ["Made to measure", "Double & triple glazing", "Multi-point locking"],
  },
  {
    slug: "doors",
    name: "Doors",
    shortName: "Doors",
    tagline: "A first impression that lasts for decades.",
    description:
      "Front, back, patio and bifold doors engineered for security and designed to suit every style of home.",
    image: "frontDoor",
    highlights: ["Enhanced security locks", "Weather-sealed", "Hundreds of styles"],
  },
  {
    slug: "living-spaces",
    name: "Living Spaces",
    shortName: "Living Spaces",
    tagline: "More room to live, all year round.",
    description:
      "Conservatories and garden rooms designed around the way you live.",
    image: "conservatory",
    highlights: ["Bespoke design", "Year-round comfort", "Full project management"],
  },
  {
    slug: "garage-doors",
    name: "Garage Doors",
    shortName: "Garage Doors",
    tagline: "Secure, insulated and beautifully finished.",
    description: "Roller, sectional, up-and-over and side-hinged garage doors with optional remote operation.",
    image: "garageDoor",
    highlights: ["Remote control options", "Insulated panels", "Made to fit"],
  },
  {
    slug: "roofline-cladding",
    name: "Roofline & Cladding",
    shortName: "Roofline",
    tagline: "Protect your home from the top down.",
    description:
      "Low-maintenance fascias, soffits, guttering and exterior cladding that protect and transform your home.",
    image: "roofline",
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

const LIVING_BASE = {
  materials: ["uPVC", "Aluminium", "Brick & render", "Glass"],
  colours: c("white", "cream", "anthracite", "black", "agate", "green", "oak"),
  installation: [
    "Design consultation and free site survey.",
    "Detailed drawings, planning guidance and building regulations support.",
    "Groundworks and foundations by our own construction team.",
    "Frame, roof and glazing installed, followed by electrics and finishing.",
    "Final inspection and handover with all certificates.",
  ],
  maintenance: [
    "Clean glass roof panels twice a year, or choose self-cleaning glass.",
    "Clear gutters and roof drainage every autumn.",
    "Wipe frames with warm soapy water.",
    "Ventilate regularly to manage condensation in colder months.",
  ],
  faqs: [
    { q: "Do I need planning permission?", a: "Many projects fall under permitted development, but our designers will check your property and handle applications where needed." },
    { q: "Can I use it all year round?", a: "Yes. Insulated roofs, high-performance glazing and optional heating keep the room comfortable in every season." },
    { q: "How long does a build take?", a: "Most projects take between three and eight weeks on site, depending on size and complexity." },
  ],
};

const GARAGE_BASE = {
  materials: ["Steel", "Insulated aluminium", "GRP", "Timber"],
  colours: c("anthracite", "black", "white", "agate", "oak", "rosewood", "green"),
  installation: [
    "Free survey to measure the opening, headroom and side room.",
    "Door manufactured to measure.",
    "Old door removed and disposed of responsibly.",
    "New door fitted, motor configured and safety features tested.",
    "Handover of remotes, keys and care guidance.",
  ],
  maintenance: [
    "Wash panels with mild soapy water a few times a year.",
    "Lubricate rollers, tracks and hinges every six months.",
    "Test the safety reverse feature monthly on motorised doors.",
    "Book an annual service to keep springs and motors in top condition.",
  ],
  faqs: [
    { q: "Can I add a remote-controlled motor later?", a: "Most of our doors can be upgraded to electric operation after installation." },
    { q: "Are your garage doors insulated?", a: "Insulated options are available for sectional and roller doors, ideal for garages used as workshops or utility space." },
    { q: "Do I need a power supply?", a: "A standard socket near the door is all that is needed for motorised doors." },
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

/* ---------- Product builder ---------- */

type ProductSeed = Pick<Product, "slug" | "name" | "summary" | "intro" | "image" | "styles" | "specs"> & {
  shortName?: string;
  benefits: [string, string][];
  gallery?: ImageKey[];
  popular?: boolean;
  extraFaqs?: Faq[];
};

function build(category: CategorySlug, base: typeof WINDOW_BASE, seed: ProductSeed): Product {
  const fallbackGallery: Record<CategorySlug, ImageKey[]> = {
    windows: ["windows", "interiorWindows", "traditionalHome", "heroHome"],
    doors: ["frontDoor", "bifoldDoors", "heroHome", "afterHome"],
    "living-spaces": ["conservatory", "gardenRoom", "bifoldDoors", "heroHome"],
    "garage-doors": ["garageDoor", "heroHome", "cladding", "afterHome"],
    "roofline-cladding": ["roofline", "cladding", "afterHome", "heroHome"],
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
  };
}

const w = (s: ProductSeed) => build("windows", WINDOW_BASE, s);
const d = (s: ProductSeed) => build("doors", DOOR_BASE, s);
const l = (s: ProductSeed) => build("living-spaces", LIVING_BASE, s);
const g = (s: ProductSeed) => build("garage-doors", GARAGE_BASE, s);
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

const doorSpecs = (thickness: string, extra: [string, string][] = []): Spec[] => {
  const rows: [string, string][] = [
    ["Door thickness", thickness],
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
    image: "windows",
    styles: ["Casement", "Flush casement", "Tilt & turn", "Bay & bow", "Sash-effect"],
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
    image: "aluminiumWindows",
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
    image: "casementWindows",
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
    image: "flushCasementWindows",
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
    name: "Sash-Effect Windows (Sliding Sash)",
    shortName: "Sash-effect",
    summary: "Timeless vertical sliders, faithfully recreated for period homes.",
    intro:
      "Our sliding sash windows recreate the elegance of Georgian and Victorian styles with modern balances, slim meeting rails and tilt-in sashes for safe, easy cleaning.",
    image: "slidingSashWindows",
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
    name: "Bay & Bow Windows",
    shortName: "Bay & bow",
    summary: "Add space, light and kerb appeal with a projecting bay or bow.",
    intro:
      "Bay and bow windows extend your room outward, creating a bright seating nook and a striking feature on the outside of your home.",
    image: "bayWindows",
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
    image: "tiltAndTurnWindows",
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
    image: "frontDoor",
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
    image: "backDoors",
    styles: ["Half glazed", "Fully glazed", "Solid", "Stable"],
    specs: doorSpecs("44 – 48 mm"),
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
    image: "compositeDoors",
    styles: ["Contemporary", "Traditional", "Cottage", "Stable"],
    specs: doorSpecs("44 – 48 mm", [["Skin", "Glass-reinforced plastic"]]),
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
    image: "upvcDoors",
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
    image: "aluminiumDoors",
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
    image: "frenchDoors",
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
    image: "patioDoors",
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
    image: "slidingDoors",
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
    image: "bifoldDoors",
    styles: ["2-pane", "3-pane", "4-pane", "5+ pane", "Corner bifold"],
    specs: doorSpecs("Aluminium or uPVC", [["Opening", "Up to 90% of aperture"]]),
    benefits: [
      ["Wide openings", "Fold back almost the entire wall."],
      ["Traffic door", "Everyday access without opening every panel."],
      ["Flexible configurations", "Open left, right or split."],
      ["Low thresholds", "Seamless transition to your patio."],
    ],
  }),

  // LIVING SPACES
  l({
    slug: "conservatories",
    name: "Conservatories",
    shortName: "Conservatories",
    summary: "Light-filled extra living space designed for year-round comfort.",
    intro:
      "From classic Victorian and Edwardian designs to modern lean-tos, our conservatories add valuable living space with insulated roofs and high-performance glazing.",
    image: "conservatory",
    styles: ["Victorian", "Edwardian", "Lean-to", "Gable-fronted", "P-shape"],
    specs: specsOf([
      ["Roof options", "Glass, solid tiled, hybrid"],
      ["Base", "Insulated dwarf wall or full height glass"],
      ["Glazing", "Solar control, self-cleaning"],
      ["Project time", "3 – 6 weeks on site"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Extra space", "A dining room, lounge or playroom."],
      ["All-year comfort", "Insulated roofs and solar-control glass."],
      ["Adds value", "A desirable feature for buyers."],
      ["Designed for you", "Fully bespoke shapes and sizes."],
    ],
  }),
  l({
    slug: "garden-rooms",
    name: "Garden Rooms",
    shortName: "Garden rooms",
    summary: "A stylish, insulated room at the bottom of the garden.",
    intro:
      "Whether you need a home office, gym, studio or guest suite, our insulated garden rooms are designed for everyday use with power, lighting and premium glazing.",
    image: "gardenRoom",
    styles: ["Office", "Studio", "Gym", "Annexe"],
    specs: specsOf([
      ["Insulation", "Walls, floor and roof"],
      ["Cladding", "Composite or timber"],
      ["Doors", "Aluminium sliding or bifold"],
      ["Electrics", "Lighting, sockets, data"],
      ["Project time", "2 – 4 weeks"],
    ]),
    benefits: [
      ["Work from home", "A quiet, separate space to focus."],
      ["Fully insulated", "Comfortable all year."],
      ["Often no planning", "Many builds fall under permitted development."],
      ["Fast build", "Completed in weeks, not months."],
    ],
  }),

  // GARAGE DOORS
  g({
    slug: "roller-garage-doors",
    name: "Roller Garage Doors",
    shortName: "Roller",
    summary: "Space-saving doors that roll neatly into a compact box above the opening.",
    intro:
      "Roller garage doors open vertically so you can park right up to the door, with insulated aluminium slats and remote operation as standard.",
    image: "rollerGarageDoors",
    styles: ["55 mm slat", "77 mm slat", "Vision slats"],
    specs: specsOf([
      ["Slats", "Foam-insulated aluminium"],
      ["Operation", "Remote control motor"],
      ["Safety", "Safety edge and obstacle detection"],
      ["Guarantee", "5 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Space saving", "No swing-out or overhead tracks."],
      ["Insulated", "Keeps the garage warmer."],
      ["Convenient", "Open from your car."],
      ["Secure", "Anti-lift locks."],
    ],
  }),
  g({
    slug: "sectional-garage-doors",
    name: "Sectional Garage Doors",
    shortName: "Sectional",
    summary: "Insulated panels that lift vertically for maximum driveway space.",
    intro:
      "Sectional doors rise vertically and slide under the ceiling, providing excellent insulation, smooth operation and a premium look.",
    image: "sectionalGarageDoors",
    styles: ["Ribbed", "Panelled", "Smooth flush", "Woodgrain"],
    specs: specsOf([
      ["Panel thickness", "40 mm insulated"],
      ["Operation", "Manual or motorised"],
      ["Seals", "All-round weather seals"],
      ["Guarantee", "10 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Excellent insulation", "Thick foam-filled panels."],
      ["Drive-up space", "Opens vertically."],
      ["Quiet", "Smooth, quiet operation."],
      ["Stylish", "Contemporary and traditional designs."],
    ],
  }),
  g({
    slug: "up-and-over-garage-doors",
    name: "Up-and-Over Garage Doors",
    shortName: "Up & over",
    summary: "The classic, cost-effective garage door in a wide range of designs.",
    intro:
      "Up-and-over doors pivot outward and slide into the roof space — a reliable, affordable option with dozens of panel designs.",
    image: "garageDoor",
    styles: ["Canopy", "Retractable", "Ribbed", "Georgian"],
    specs: specsOf([
      ["Material", "Steel or GRP"],
      ["Operation", "Manual, motor optional"],
      ["Locking", "Multi-point"],
      ["Guarantee", "5 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Affordable", "Great value garage door."],
      ["Many designs", "Styles to suit any home."],
      ["Easy to use", "Counterbalanced for light operation."],
      ["Upgradeable", "Add a motor later."],
    ],
  }),
  g({
    slug: "side-hinged-garage-doors",
    name: "Side-Hinged Garage Doors",
    shortName: "Side-hinged",
    summary: "Traditional doors that open like a pair of gates for easy pedestrian access.",
    intro:
      "Side-hinged doors open outward like French doors, making it easy to walk in and out without opening the full width — ideal for workshops and storage.",
    image: "sideHingedGarageDoors",
    styles: ["Equal split", "Unequal split", "Panelled", "Ribbed"],
    specs: specsOf([
      ["Material", "Steel, GRP or timber"],
      ["Locking", "Multi-point with shootbolts"],
      ["Opening", "Outward"],
      ["Guarantee", "5 years (demo — confirm terms)"],
    ]),
    benefits: [
      ["Pedestrian access", "Open one leaf to walk through."],
      ["No headroom needed", "Ideal for garages with low ceilings."],
      ["Traditional look", "Perfect for period properties."],
      ["Secure", "Robust multi-point locking."],
    ],
  }),

  // ROOFLINE & CLADDING
  r({
    slug: "fascias",
    name: "Fascias",
    shortName: "Fascias",
    summary: "Durable boards that protect your rafters and support your guttering.",
    intro:
      "Fascia boards run along the base of your roof, protecting the timber and providing a strong mounting for gutters. Ours never rot, flake or need painting.",
    image: "fascias",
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
    image: "soffits",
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
    image: "guttering",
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
    slug: "exterior-cladding",
    name: "Exterior Cladding",
    shortName: "Exterior cladding",
    summary: "Transform your façade with low-maintenance timber-effect cladding.",
    intro:
      "Our composite and uPVC cladding gives your home a striking contemporary look while adding a protective, weatherproof layer that never needs staining.",
    image: "cladding",
    gallery: ["cladding", "gardenRoom", "heroHome", "afterHome"],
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
  return PRODUCTS.filter((p) => p.category === slug);
}

export function getProduct(category: string, slug: string) {
  return PRODUCTS.find((p) => p.category === category && p.slug === slug);
}

export type CategoryGroup = {
  id: string;
  name: string;
  description: string;
  image: ImageKey;
  productSlugs: string[];
};

export const CATEGORY_GROUPS: Record<CategorySlug, CategoryGroup[]> = {
  windows: [
    {
      id: "materials",
      name: "Explore Materials",
      description: "Thermally broken aluminium, durable uPVC and engineered timber frames.",
      image: "aluminiumWindows",
      productSlugs: ["upvc-windows", "aluminium-windows", "timber-windows"],
    },
    {
      id: "styles",
      name: "Explore Styles",
      description: "From classic casements and flush sashes to panoramic bays and tilt & turns.",
      image: "casementWindows",
      productSlugs: [
        "casement-windows",
        "flush-casement-windows",
        "tilt-and-turn-windows",
        "bay-windows",
        "sliding-sash-windows",
      ],
    },
    {
      id: "glazing",
      name: "Explore Glazing",
      description: "A++ rated double and triple glazed units engineered to save energy.",
      image: "doubleGlazing",
      productSlugs: ["double-glazing", "triple-glazing"],
    },
  ],
  doors: [
    {
      id: "materials",
      name: "Explore Materials",
      description: "High-security composite, durable uPVC and sleek architectural aluminium.",
      image: "compositeDoors",
      productSlugs: ["composite-doors", "upvc-doors", "aluminium-doors"],
    },
    {
      id: "entrance-doors",
      name: "Front & Back Doors",
      description: "Secure entrance doors tailored to your property's architecture.",
      image: "frontDoor",
      productSlugs: ["front-doors", "back-doors"],
    },
    {
      id: "patio-garden-doors",
      name: "Patio & Garden Doors",
      description: "Wide opening bifolds, classic French doors and sliding patio systems.",
      image: "frenchDoors",
      productSlugs: ["bifold-doors", "french-doors", "patio-doors", "sliding-doors"],
    },
  ],
  "living-spaces": [
    {
      id: "living-spaces",
      name: "Explore Living Spaces",
      description: "Bespoke conservatories and fully insulated standalone garden rooms.",
      image: "conservatory",
      productSlugs: ["conservatories", "garden-rooms"],
    },
  ],
  "garage-doors": [
    {
      id: "garage-doors",
      name: "Explore Garage Doors",
      description: "Insulated roller, sectional, up-and-over and side-hinged garage doors.",
      image: "rollerGarageDoors",
      productSlugs: [
        "roller-garage-doors",
        "sectional-garage-doors",
        "up-and-over-garage-doors",
        "side-hinged-garage-doors",
      ],
    },
  ],
  "roofline-cladding": [
    {
      id: "roofline-drainage",
      name: "Roofline & Drainage",
      description: "Maintenance-free fascias, soffits, high-capacity guttering and accessories.",
      image: "fascias",
      productSlugs: ["fascias", "soffits", "guttering", "downpipes", "roofline-accessories"],
    },
    {
      id: "cladding",
      name: "Exterior Cladding",
      description: "Weatherproof composite and uPVC cladding that never needs painting.",
      image: "cladding",
      productSlugs: ["exterior-cladding"],
    },
  ],
};

export function getCategoryGroups(categorySlug: CategorySlug): {
  id: string;
  name: string;
  description: string;
  image: ImageKey;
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

/** The 12 headline product tiles shown on the homepage. */
export const HOME_CATEGORY_TILES: { label: string; category: CategorySlug; product?: string; image: ImageKey }[] = [
  { label: "Windows", category: "windows", image: "windows" },
  { label: "Front & Back Doors", category: "doors", product: "front-doors", image: "frontDoor" },
  { label: "Composite Doors", category: "doors", product: "composite-doors", image: "compositeDoors" },
  { label: "Patio Doors", category: "doors", product: "patio-doors", image: "patioDoors" },
  { label: "Bifold Doors", category: "doors", product: "bifold-doors", image: "bifoldDoors" },
  { label: "Conservatories", category: "living-spaces", product: "conservatories", image: "conservatory" },
  { label: "Garden Rooms", category: "living-spaces", product: "garden-rooms", image: "gardenRoom" },
  { label: "Garage Doors", category: "garage-doors", image: "rollerGarageDoors" },
  { label: "Roofline", category: "roofline-cladding", image: "fascias" },
  { label: "Guttering", category: "roofline-cladding", product: "guttering", image: "guttering" },
  { label: "Fascias & Soffits", category: "roofline-cladding", product: "fascias", image: "soffits" },
  { label: "Cladding", category: "roofline-cladding", product: "exterior-cladding", image: "cladding" },
];
