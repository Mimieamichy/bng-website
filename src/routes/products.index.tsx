import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
import { CATEGORIES, getProductsByCategory } from "@/data/products";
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
      {CATEGORIES.map((c, i) => (
        <section key={c.slug} className={i % 2 ? "section-y bg-secondary" : "section-y"}>
          <div className="container-site">
            <SectionHeading
              eyebrow={c.highlights.join(" · ")}
              title={c.name}
              description={c.description}
              action={
                <Link to="/products/$category" params={{ category: c.slug }} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                  View all {c.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {getProductsByCategory(c.slug)
                .slice(0, 4)
                .map((p, j) => (
                  <Reveal key={p.slug} delay={j * 0.05}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
