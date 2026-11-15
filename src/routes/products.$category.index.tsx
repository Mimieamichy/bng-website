import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpen, Check, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
import { getGuidesForCategory } from "@/data/articles";
import { PROJECTS } from "@/data/inspiration";
import { getCategory, getCategoryGroups, getProductsByCategory } from "@/data/products";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$category/")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({ title: `${loaderData.category.name} — ${loaderData.category.tagline}`, description: loaderData.category.description })
      : [{ title: "Category not found | BERI Home Improvement" }, { name: "robots", content: "noindex" }],
  }),
  component: CategoryPage,
});

const TAG_FOR: Record<string, string> = {
  windows: "windows",
  doors: "doors",
  "living-spaces": "conservatories",
  "garage-doors": "exterior",
  "roofline-cladding": "exterior",
};

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const products = getProductsByCategory(category.slug);
  const groups = getCategoryGroups(category.slug);
  const guides = getGuidesForCategory(category.slug, 3);
  const projects = PROJECTS.filter((p) => p.tags.includes(TAG_FOR[category.slug] as never)).slice(0, 3);

  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleGroups = activeTab === "all" ? groups : groups.filter((g) => g.id === activeTab);

  return (
    <>
      <PageHero
        eyebrow={category.name}
        title={category.tagline}
        description={category.description}
        image={img(category.image)}
        crumbs={[{ label: "Products", to: "/products" }, { label: category.name }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/quote" search={{ category: category.slug }}>
              Get a quote
            </Link>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <Link to="/brochure">Request a brochure</Link>
          </Button>
        </div>
      </PageHero>

      <section className="border-b">
        <div className="container-site flex flex-wrap gap-x-10 gap-y-3 py-6">
          {category.highlights.map((h) => (
            <span key={h} className="flex items-center gap-2 text-sm font-semibold">
              <Check className="h-4 w-4 text-primary" /> {h}
            </span>
          ))}
        </div>
      </section>

      {/* Main product catalog grouped Anglian-style */}
      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Product range</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Explore our {category.name.toLowerCase()}
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Browse our range by material, style or glazing specification — made to measure and installed by our certified craftsmen.
              </p>
            </div>

            {/* Subcategory filter tabs (when there are multiple groups) */}
            {groups.length > 1 && (
              <div className="flex flex-wrap gap-1.5 rounded-lg border bg-secondary/50 p-1 text-sm font-medium">
                <button
                  type="button"
                  onClick={() => setActiveTab("all")}
                  className={cn(
                    "rounded-md px-3.5 py-1.5 transition-colors",
                    activeTab === "all" ? "bg-background font-semibold text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  All
                </button>
                {groups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveTab(g.id)}
                    className={cn(
                      "rounded-md px-3.5 py-1.5 transition-colors",
                      activeTab === g.id ? "bg-background font-semibold text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick-browse visual tiles bar with image on top and name underneath (Anglian style) */}
          <div className="mt-8 rounded-xl border bg-card/60 p-4 shadow-2xs">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Quick browse by {category.slug === "windows" ? "material & style" : "range"}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
              {products.map((p) => (
                <a
                  key={p.slug}
                  href={`#${p.slug}`}
                  className="group flex flex-col items-center rounded-lg border border-border/70 bg-background p-1.5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-card"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-muted">
                    <img
                      src={img(p.image)}
                      alt={p.shortName || p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-108"
                    />
                  </div>
                  <span className="mt-1.5 block w-full truncate text-[0.72rem] font-bold text-foreground transition-colors group-hover:text-primary sm:text-xs">
                    {p.shortName || p.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Grouped product sections */}
          <div className="mt-12 space-y-16">
            {visibleGroups.map((group) => (
              <div key={group.id} id={group.id} className="scroll-mt-28">
                <div className="mb-8 border-b pb-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-md border bg-muted shadow-xs">
                      <img
                        src={img(group.image)}
                        alt={group.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                        {group.name}
                      </h3>
                      {group.description && (
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {group.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.products.map((p, i) => (
                    <div key={p.slug} id={p.slug} className="scroll-mt-28">
                      <Reveal delay={(i % 3) * 0.05}>
                        <ProductCard product={p} />
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section-y bg-secondary">
          <div className="container-site">
            <SectionHeading eyebrow="Inspiration" title="Recent projects" />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <Link key={p.slug} to="/inspiration/$slug" params={{ slug: p.slug }} className="group block overflow-hidden rounded-md bg-background shadow-card">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={img(p.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold group-hover:text-primary">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="container-site">
          <SectionHeading eyebrow="Buying guides" title={`Helpful reading on ${category.name.toLowerCase()}`} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {guides.map((a) => (
              <Link key={a.slug} to="/blog/$slug" params={{ slug: a.slug }} className="flex items-start gap-3 rounded-md border p-5 transition-colors hover:border-primary">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-bold">{a.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{a.readingTime} min read</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Ready for new ${category.name.toLowerCase()}?`} />
    </>
  );
}
