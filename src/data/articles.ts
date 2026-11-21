import type { ImageKey } from "@/lib/images";

export const ARTICLE_CATEGORIES = [
  "Home improvement",
  "Windows",
  "Doors",
  "Conservatories",
  "Living spaces",
  "Energy efficiency",
  "Interior design",
  "Exterior design",
  "Maintenance",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  date: string; // ISO
  readingTime: number;
  image: ImageKey;
  relatedCategory?: string; // product category slug for mega menu guides
  body: { heading?: string; paragraphs: string[]; list?: string[] }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "double-vs-triple-glazing",
    title: "Double vs triple glazing: which is right for your home?",
    excerpt: "We compare warmth, noise reduction, cost and lifespan so you can choose with confidence.",
    category: "Energy efficiency",
    author: "Amara Nyuy",
    date: "2026-10-14",
    readingTime: 6,
    image: "interiorWindows",
    relatedCategory: "windows",
    body: [
      {
        paragraphs: [
          "Choosing between double and triple glazing is one of the most common questions our design consultants hear. Both will make a dramatic difference compared to old single-glazed or failing units, but each suits different homes and budgets.",
        ],
      },
      {
        heading: "How the glazing works",
        paragraphs: [
          "Double glazing uses two panes separated by a gas-filled cavity. Triple glazing adds a third pane and a second cavity, further slowing the transfer of heat and sound.",
        ],
      },
      {
        heading: "When triple glazing makes sense",
        paragraphs: ["Triple glazing comes into its own in certain situations:"],
        list: [
          "Homes in exposed, windy or very cold locations",
          "Properties near busy roads, railways or flight paths",
          "North-facing rooms that receive little solar gain",
          "New-build or deep-retrofit projects aiming for very low energy use",
        ],
      },
      {
        heading: "Our recommendation",
        paragraphs: [
          "For most homes, modern A-rated double glazing offers the best balance of performance and value. Your surveyor will advise on the right choice for each room during your free consultation.",
        ],
      },
    ],
  },
  {
    slug: "choosing-a-front-door",
    title: "How to choose the perfect front door",
    excerpt: "Style, security, colour and hardware — a step-by-step guide to the door that defines your home.",
    category: "Doors",
    author: "Daniel Beri",
    date: "2026-09-28",
    readingTime: 5,
    image: "frontDoor",
    relatedCategory: "doors",
    body: [
      {
        paragraphs: [
          "Your front door is the first thing visitors notice and one of the most important security features of your home. Here is how we help customers narrow down the choice.",
        ],
      },
      {
        heading: "Start with the architecture",
        paragraphs: [
          "Period homes suit panelled designs with traditional glazing, while contemporary homes look sharp with flush aluminium or minimal composite doors.",
        ],
      },
      {
        heading: "Prioritise security",
        paragraphs: ["Look for multi-point locking, anti-snap cylinders and laminated glass. Every BNG door includes these as standard."],
      },
      {
        heading: "Choose colour with confidence",
        paragraphs: [
          "Dark shades like anthracite and black remain hugely popular, while heritage greens and our signature crimson add personality. Try combinations in our online visualiser.",
        ],
      },
    ],
  },
  {
    slug: "conservatory-vs-garden-room",
    title: "Conservatory or garden room? The key differences explained",
    excerpt: "Understand the design, comfort and lifestyle differences between a conservatory and an insulated garden room.",
    category: "Living spaces",
    author: "Amara Nyuy",
    date: "2026-09-02",
    readingTime: 7,
    image: "conservatory",
    relatedCategory: "living-spaces",
    body: [
      {
        paragraphs: [
          "Both conservatories and garden rooms add light-filled space to your property, but they serve different lifestyles.",
        ],
      },
      {
        heading: "Conservatories",
        paragraphs: ["Predominantly glazed walls and roof deliver maximum natural light and panoramic garden views attached directly to your home."],
      },
      {
        heading: "Garden Rooms",
        paragraphs: [
          "A freestanding, insulated retreat ideal for a home office, gym, studio or entertaining space separate from the main house.",
        ],
      },
      {
        heading: "Which should you choose?",
        paragraphs: [
          "If you want seamless flow from your main living area bathed in light, a conservatory is ideal. If you want a quiet, dedicated space away from household noise, choose a garden room.",
        ],
      },
    ],
  },
  {
    slug: "garage-door-buying-guide",
    title: "Garage door buying guide: roller, sectional or up-and-over?",
    excerpt: "Compare the four main garage door types and find the right fit for your driveway and budget.",
    category: "Home improvement",
    author: "Samuel Fon",
    date: "2026-08-19",
    readingTime: 6,
    image: "garageDoor",
    relatedCategory: "garage-doors",
    body: [
      { paragraphs: ["The right garage door depends on your headroom, driveway length and how you use your garage."] },
      {
        heading: "Quick comparison",
        paragraphs: ["A simple way to think about each type:"],
        list: [
          "Roller — best for short driveways and limited headroom",
          "Sectional — best insulation and a premium look",
          "Up-and-over — the most affordable, with many designs",
          "Side-hinged — ideal for pedestrian access and workshops",
        ],
      },
    ],
  },
  {
    slug: "roofline-maintenance-checklist",
    title: "Your seasonal roofline maintenance checklist",
    excerpt: "Simple checks that keep gutters flowing and protect your home from damp.",
    category: "Maintenance",
    author: "Samuel Fon",
    date: "2026-08-01",
    readingTime: 4,
    image: "roofline",
    relatedCategory: "roofline-cladding",
    body: [
      { paragraphs: ["A few minutes of maintenance twice a year can prevent costly damp and timber repairs."] },
      {
        heading: "Autumn",
        paragraphs: ["Before the wet season arrives:"],
        list: ["Clear leaves from gutters", "Check downpipes for blockages", "Look for sagging gutter runs"],
      },
      {
        heading: "Spring",
        paragraphs: ["After winter weather:"],
        list: ["Wash fascias and soffits", "Inspect joints for leaks", "Check vents are clear"],
      },
    ],
  },
  {
    slug: "kerb-appeal-ideas",
    title: "Seven exterior upgrades that boost kerb appeal",
    excerpt: "From a statement front door to modern cladding — simple changes with a big impact.",
    category: "Exterior design",
    author: "Daniel Beri",
    date: "2026-07-15",
    readingTime: 5,
    image: "afterHome",
    body: [
      { paragraphs: ["First impressions count, whether you are selling or simply want to love coming home."] },
      {
        heading: "Our favourite upgrades",
        paragraphs: ["These changes deliver the biggest visual return:"],
        list: [
          "A new front door in a bold colour",
          "Dark-framed replacement windows",
          "Fresh fascias, soffits and guttering",
          "Contemporary cladding on a feature wall",
          "A coordinated garage door",
          "Exterior lighting",
          "Tidy, planted entrance",
        ],
      },
    ],
  },
  {
    slug: "bringing-light-indoors",
    title: "Designing with light: how glazing changes your interior",
    excerpt: "How larger windows, bifolds and roof lanterns can transform the feel of your rooms.",
    category: "Interior design",
    author: "Amara Nyuy",
    date: "2026-06-30",
    readingTime: 5,
    image: "bifoldDoors",
    body: [
      { paragraphs: ["Natural light makes rooms feel larger, calmer and more inviting. Glazing is the most powerful tool you have to bring it in."] },
      { heading: "Go big with doors", paragraphs: ["Bifold and sliding doors can turn a whole wall into glass, connecting kitchen and garden."] },
      { heading: "Look up", paragraphs: ["A roof lantern draws light deep into the centre of a room where windows cannot reach."] },
    ],
  },
  {
    slug: "sash-window-restoration-or-replacement",
    title: "Sash windows: restore or replace?",
    excerpt: "How to decide whether your period sash windows can be saved — and what modern replacements offer.",
    category: "Windows",
    author: "Daniel Beri",
    date: "2026-06-10",
    readingTime: 6,
    image: "traditionalHome",
    relatedCategory: "windows",
    body: [
      { paragraphs: ["Original sash windows are a treasured feature of many period homes, but rot, rattles and draughts take their toll."] },
      { heading: "When to replace", paragraphs: ["If frames are extensively rotten or the glazing can no longer meet your comfort needs, modern sash replacements can faithfully recreate the original look with far better performance."] },
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: Article, count = 3) {
  const same = ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category);
  const rest = ARTICLES.filter((a) => a.slug !== article.slug && a.category !== article.category);
  return [...same, ...rest].slice(0, count);
}

export function getGuidesForCategory(categorySlug: string, count = 2) {
  const matches = ARTICLES.filter((a) => a.relatedCategory === categorySlug);
  return (matches.length ? matches : ARTICLES).slice(0, count);
}
