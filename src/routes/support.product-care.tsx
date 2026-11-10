import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wrench } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/sections/primitives";
import { CATEGORIES, getProductsByCategory } from "@/data/products";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/support/product-care")({
  head: () => ({
    meta: seo({
      title: "Product care guides",
      description: "Simple care and maintenance guides for your BERI Home Improvement windows, doors, conservatories, garage doors and roofline.",
    }),
  }),
  component: ProductCarePage,
});

function ProductCarePage() {
  const guides = CATEGORIES.map((category) => {
    const product = getProductsByCategory(category.slug)[0];
    return { category, maintenance: product?.maintenance ?? [] };
  });

  return (
    <>
      <PageHero
        eyebrow="Product care"
        title="Keep everything looking and working like new"
        description="A few minutes of simple care each season protects your investment and keeps your guarantee in good shape."
        crumbs={[
          { label: "Support", to: "/support" },
          { label: "Product care" },
        ]}
      />

      <section className="section-y">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {guides.map(({ category, maintenance }, i) => (
            <Reveal key={category.slug} delay={(i % 2) * 0.06} className="flex flex-col rounded-md border bg-background p-7 shadow-card">
              <h2 className="text-xl font-extrabold">{category.name}</h2>
              <ul className="mt-5 flex-1 space-y-3">
                {maintenance.map((tip) => (
                  <li key={tip} className="flex gap-3 text-sm text-muted-foreground">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/products/$category"
                params={{ category: category.slug }}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Explore our {category.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="container-site mt-12">
          <p className="rounded-md bg-accent p-5 text-sm text-accent-foreground">
            <strong>Need a hand?</strong> Our aftercare team can service, adjust or repair any product we’ve installed — book a visit from the{" "}
            <Link to="/support" className="font-semibold underline">
              support centre
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand title="Time for an upgrade instead?" />
    </>
  );
}
