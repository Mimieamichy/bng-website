import { CATEGORIES, PRODUCTS, getProductGroup } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import { SUPPORT_FAQS } from "@/data/faqs";
import { PROJECTS } from "@/data/inspiration";

export type SearchKind = "Product" | "Category" | "Guide" | "Support" | "Inspiration";

export type SearchItem = {
  id: string;
  kind: SearchKind;
  title: string;
  description: string;
  keywords: string;
  link:
    | { to: "/products/$category"; params: { category: string } }
    | { to: "/products/$category/$product"; params: { category: string; product: string } }
    | { to: "/blog/$slug"; params: { slug: string } }
    | { to: "/inspiration/$slug"; params: { slug: string } }
    | { to: "/support"; params?: undefined };
};

export const SEARCH_INDEX: SearchItem[] = [
  ...CATEGORIES.map<SearchItem>((c) => ({
    id: `cat-${c.slug}`,
    kind: "Category",
    title: c.name,
    description: c.description,
    keywords: c.highlights.join(" "),
    link: { to: "/products/$category", params: { category: c.slug } },
  })),
  ...PRODUCTS.map<SearchItem>((p) => {
    const pg = getProductGroup(p.slug);
    return {
      id: `prod-${p.slug}`,
      kind: "Product",
      title: p.name,
      description: p.summary,
      keywords: [p.category, pg?.group.name ?? "", ...p.styles, ...p.materials].join(" "),
      link: { to: "/products/$category/$product", params: { category: p.category, product: p.slug } },
    };
  }),
  ...ARTICLES.map<SearchItem>((a) => ({
    id: `art-${a.slug}`,
    kind: "Guide",
    title: a.title,
    description: a.excerpt,
    keywords: a.category,
    link: { to: "/blog/$slug", params: { slug: a.slug } },
  })),
  ...SUPPORT_FAQS.map<SearchItem>((f) => ({
    id: `faq-${f.id}`,
    kind: "Support",
    title: f.q,
    description: f.a,
    keywords: f.topic,
    link: { to: "/support" },
  })),
  ...PROJECTS.map<SearchItem>((p) => ({
    id: `proj-${p.slug}`,
    kind: "Inspiration",
    title: p.title,
    description: p.summary,
    keywords: p.tags.join(" "),
    link: { to: "/inspiration/$slug", params: { slug: p.slug } },
  })),
];

/** Simple ranked search: every query word must appear; title hits rank higher. */
export function searchSite(query: string, limit = 50): SearchItem[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored = SEARCH_INDEX.map((item) => {
    const title = item.title.toLowerCase();
    const hay = `${title} ${item.description.toLowerCase()} ${item.keywords.toLowerCase()}`;
    if (!words.every((w) => hay.includes(w))) return null;
    let score = 0;
    for (const w of words) {
      if (title.startsWith(w)) score += 6;
      else if (title.includes(w)) score += 4;
      else score += 1;
    }
    if (item.kind === "Product" || item.kind === "Category") score += 1;
    return { item, score };
  }).filter((x): x is { item: SearchItem; score: number } => x !== null);
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item);
}
