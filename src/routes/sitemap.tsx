import { createFileRoute, Link } from "@tanstack/react-router";
import { openTermsModal } from "@/components/layout/TermsModal";
import { PageHero } from "@/components/sections/PageHero";
import { ARTICLES } from "@/data/articles";
import { PROJECTS } from "@/data/inspiration";
import { CATEGORIES, getProductsByCategory } from "@/data/products";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sitemap")({
  head: () => ({
    meta: seo({
      title: "Sitemap",
      description: "Every page on the BERI Home Improvement website — products, inspiration, guides, support and company information.",
    }),
  }),
  component: SitemapPage,
});

const COMPANY = [
  { label: "About us", to: "/about" },
  { label: "Accreditations", to: "/accreditations" },
  { label: "Locations", to: "/locations" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

const SUPPORT = [
  { label: "Support centre", to: "/support" },
  { label: "Product care", to: "/support/product-care" },
  { label: "Guarantees", to: "/guarantees" },
  { label: "Finance", to: "/finance" },
  { label: "Request a brochure", to: "/brochure" },
  { label: "Get a quote", to: "/quote" },
  { label: "Visualiser", to: "/visualiser" },
] as const;

const LEGAL: Array<
  | { label: string; to: string; onClick?: never }
  | { label: string; onClick: () => void; to?: never }
> = [
  { label: "Privacy policy", to: "/privacy" },
  { label: "Cookie policy", to: "/cookies" },
  { label: "Terms & conditions", onClick: openTermsModal },
];

function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Sitemap" title="Every page, one place" crumbs={[{ label: "Sitemap" }]} size="sm" />

      <section className="section-y">
        <div className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Products</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <Link to="/products" className="font-semibold text-primary hover:underline">
                  All products
                </Link>
              </li>
              {CATEGORIES.map((c) => {
                const products = getProductsByCategory(c.slug);
                return (
                  <li key={c.slug} className="space-y-1.5">
                    <Link to="/products/$category" params={{ category: c.slug }} className="font-semibold text-primary hover:underline">
                      {c.name}
                    </Link>
                    <ul className="border-l pl-3 text-xs space-y-1">
                      {products.map((p) => (
                        <li key={p.slug}>
                          <Link to="/products/$category/$product" params={{ category: c.slug, product: p.slug }} className="text-muted-foreground hover:text-primary">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Inspiration</h2>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <li>
                  <Link to="/inspiration" className="font-semibold text-primary hover:underline">
                    All projects
                  </Link>
                </li>
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <Link to="/inspiration/$slug" params={{ slug: p.slug }} className="hover:text-primary">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Guides & blog</h2>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <li>
                  <Link to="/blog" className="font-semibold text-primary hover:underline">
                    All guides
                  </Link>
                </li>
                {ARTICLES.map((a) => (
                  <li key={a.slug}>
                    <Link to="/blog/$slug" params={{ slug: a.slug }} className="hover:text-primary">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Customer support</h2>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {SUPPORT.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Company</h2>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {COMPANY.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">Legal</h2>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {LEGAL.map((l) => (
                  <li key={l.label}>
                    {"onClick" in l ? (
                      <button
                        type="button"
                        onClick={l.onClick}
                        className="cursor-pointer text-muted-foreground hover:text-primary"
                      >
                        {l.label}
                      </button>
                    ) : (
                      <Link to={l.to} className="hover:text-primary">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
