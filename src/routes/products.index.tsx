import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
import { CATEGORIES, getCategoryGroups, getProductsByCategory } from "@/data/products";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: seo({
      title: "All Products — Windows, Doors, Living Spaces & More",
      description: "Browse every BERI Home Improvement product: windows, doors, conservatories, garden rooms, garage doors, roofline and cladding.",
    }),
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="Products made for the way you live"
        description="From a single front door to a complete living space transformation, every product is made to measure and fitted by our own team."
        image={img("cladding")}
        crumbs={[{ label: "Products" }]}
      />
      {CATEGORIES.map((c, i) => {
        const groups = getCategoryGroups(c.slug);
        const products = getProductsByCategory(c.slug);

        return (
          <section key={c.slug} className={i % 2 ? "section-y bg-secondary" : "section-y"}>
            <div className="container-site">
              <SectionHeading
                eyebrow={c.highlights.join(" · ")}
                title={c.name}
                description={c.description}
                action={
                  <Link
                    to="/products/$category"
                    params={{ category: c.slug }}
                    className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                  >
                    View all {c.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
                  </Link>
                }
              />

              {/* Subcategory group navigation pills */}
              {groups.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">Categories:</span>
                  {groups.map((g) => (
                    <Link
                      key={g.id}
                      to="/products/$category"
                      params={{ category: c.slug }}
                      hash={g.id}
                      className="inline-flex items-center gap-1.5 rounded-full border bg-background/80 py-1 pl-1.5 pr-3 text-xs font-semibold text-foreground/85 shadow-xs transition-colors hover:border-primary hover:text-primary"
                    >
                      <img src={img(g.image)} alt="" className="h-4 w-5 rounded-full object-cover" />
                      {g.name}
                    </Link>
                  ))}
                </div>
              )}

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.slice(0, 4).map((p, j) => (
                  <Reveal key={p.slug} delay={j * 0.05}>
                    <ProductCard product={p} showGroup />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
