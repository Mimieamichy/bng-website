import { useState } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight, Palette, Phone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal, SectionHeading, Stars } from "@/components/sections/primitives";
import { COLOURS, DUAL_COLOURS, getCategory, getProduct, getProductsByCategory, getRelatedProducts, type Colour, type ProductStyleItem } from "@/data/products";
import { REVIEWS } from "@/data/reviews";
import { SITE } from "@/data/site";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const LEGACY_REDIRECTS: Record<string, { category: string; product: string }> = {
  // Windows legacy sub-style pages
  "casement-windows": { category: "windows", product: "upvc-windows" },
  "flush-casement-windows": { category: "windows", product: "upvc-windows" },
  "tilt-and-turn-windows": { category: "windows", product: "upvc-windows" },
  "tilt-turn-windows": { category: "windows", product: "upvc-windows" },
  "bay-windows": { category: "windows", product: "upvc-windows" },
  "sliding-sash-windows": { category: "windows", product: "upvc-windows" },
  "double-glazing": { category: "windows", product: "upvc-windows" },
  "triple-glazing": { category: "windows", product: "upvc-windows" },
  // Doors legacy sub-style pages
  "front-doors": { category: "doors", product: "composite-doors" },
  "back-doors": { category: "doors", product: "composite-doors" },
  "bifold-doors": { category: "doors", product: "aluminium-doors" },
  "french-doors": { category: "doors", product: "upvc-doors" },
  "patio-doors": { category: "doors", product: "upvc-doors" },
  "sliding-doors": { category: "doors", product: "aluminium-doors" },
  // Roofline legacy pages
  soffits: { category: "roofline-cladding", product: "fascias" },
  downpipes: { category: "roofline-cladding", product: "guttering" },
  "roofline-accessories": { category: "roofline-cladding", product: "fascias" },
};

export const Route = createFileRoute("/products/$category/$product")({
  beforeLoad: ({ params }) => {
    const target = LEGACY_REDIRECTS[params.product];
    if (target) {
      throw redirect({
        to: "/products/$category/$product",
        params: { category: target.category, product: target.product },
      });
    }
  },
  loader: ({ params }) => {
    const product = getProduct(params.category, params.product);
    const category = getCategory(params.category);
    if (!product || !category) throw notFound();
    return { product, category };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({ title: `${loaderData.product.name} — ${loaderData.category.name}`, description: loaderData.product.summary })
      : [{ title: "Product not found | BERI Home Improvement" }, { name: "robots", content: "noindex" }],
    scripts: loaderData
      ? [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: loaderData.product.name,
            description: loaderData.product.summary,
            brand: { "@type": "Brand", name: SITE.legalName },
            category: loaderData.category.name,
          }),
        },
      ]
      : [],
  }),
  component: ProductPage,
});

const ALL_SECTION_NAV = [
  ["overview", "Overview"],
  ["styles", "Styles"],
  ["glazing", "Glazing"],
  ["colours", "Colours"],
  ["specs", "Specifications"],
  ["installation", "Installation & care"],
  ["faqs", "FAQs"],
  ["reviews", "Reviews"],
] as const;

function ProductStyleCard({
  style,
  productSlug,
}: {
  style: ProductStyleItem;
  productSlug: string;
}) {
  const images = style.images && style.images.length > 0 ? style.images : [style.image];
  const [activeIdx, setActiveIdx] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((curr) => (curr === 0 ? images.length - 1 : curr - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((curr) => (curr === images.length - 1 ? 0 : curr + 1));
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-primary/50">
      <div className="group/img relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <img
          src={img(images[activeIdx] ?? images[0])}
          alt={`${style.name} - view ${activeIdx + 1} of ${images.length}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {images.length > 1 && (
          <>
            <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-md bg-black/60 px-2 py-0.5 text-[0.65rem] font-semibold text-white backdrop-blur-xs shadow-xs">
              {activeIdx + 1} / {images.length}
            </span>

            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-all hover:bg-black/85 hover:scale-110 opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 focus:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-all hover:bg-black/85 hover:scale-110 opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 focus:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-xs">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveIdx(i);
                  }}
                  aria-label={`Go to image ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === activeIdx ? "w-4 bg-white" : "w-1.5 bg-white/60 hover:bg-white/90"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">
            {style.name}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {style.summary}
          </p>
          {style.features && style.features.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t pt-3 text-xs text-muted-foreground">
              {style.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-5 border-t pt-3">
          <Button asChild size="sm" variant="outline" className="w-full">
            <Link to="/quote" search={{ product: productSlug }}>
              Quote this style
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function ProductPage() {
  const { product, category } = Route.useLoaderData();
  const [colour, setColour] = useState<Colour>(product.colours[0] ?? COLOURS.white);
  const related = getRelatedProducts(product);
  const siblingMaterials = getProductsByCategory(category.slug).filter((p) => p.slug !== product.slug);
  const isRoofline = category.slug === "roofline-cladding" || category.name.toLowerCase() === "roofline";
  const reviews = isRoofline ? [] : REVIEWS.filter((r) => r.category === category.name).slice(0, 3);
  const showReviews = !isRoofline && reviews.length > 0;

  // Filter sticky nav items based on product content availability
  const sectionNav = ALL_SECTION_NAV.filter(([id]) => {
    if (id === "styles" && (!product.styleItems || product.styleItems.length === 0)) return false;
    if (id === "glazing" && (!product.glazingItems || product.glazingItems.length === 0)) return false;
    if (id === "reviews" && !showReviews) return false;
    return true;
  });

  return (
    <>
      <PageHero
        eyebrow={category.name}
        title={product.name}
        description={product.summary}
        image={img(product.image)}
        crumbs={[
          { label: "Products", to: "/products" },
          { label: category.name, to: "/products/$category", params: { category: category.slug } },
          { label: product.name },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/quote" search={{ product: product.slug }}>
              Get a free quote
            </Link>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <a href={SITE.phoneHref}>
              <Phone /> {SITE.phone}
            </a>
          </Button>
        </div>
      </PageHero>

      {/* Sticky sub-nav */}
      <nav aria-label="On this page" className="sticky top-[4.5rem] z-30 border-b bg-background/95 backdrop-blur lg:top-[7.25rem]">
        <div className="container-site flex gap-6 overflow-x-auto py-3 text-sm font-semibold">
          {sectionNav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 text-muted-foreground hover:text-primary">
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* Intro + benefits */}
      <section id="overview" className="section-y scroll-mt-40">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Introduction</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Why choose our {product.name.toLowerCase()}?</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{product.intro}</p>

            {/* Sibling material switcher */}
            {siblingMaterials.length > 0 && (
              <div className="mt-8 rounded-xl border bg-secondary/30 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Explore other {category.name.toLowerCase()} material types
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {siblingMaterials.map((m) => (
                    <Link
                      key={m.slug}
                      to="/products/$category/$product"
                      params={{ category: category.slug, product: m.slug }}
                      className="inline-flex items-center gap-2 rounded-lg border bg-background px-3 py-1.5 text-xs font-semibold text-foreground shadow-2xs transition-all hover:border-primary hover:text-primary"
                    >
                      <img src={img(m.image)} alt="" className="h-4 w-4 rounded-full object-cover" />
                      {m.shortName || m.name} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {product.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="rounded-md border p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-primary">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 1. Styles Section */}
      {product.styleItems && product.styleItems.length > 0 && (
        <section id="styles" className="section-y scroll-mt-40 bg-secondary">
          <div className="container-site space-y-10">
            <SectionHeading
              eyebrow="Styles & designs"
              title={`Available styles in ${product.name}`}
              description={`Every style is custom manufactured to your home's exact dimensions in our ${product.name.toLowerCase()} specification.`}
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {product.styleItems.map((style) => (
                <ProductStyleCard
                  key={style.id}
                  style={style}
                  productSlug={product.slug}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. Glazing & Glass Section */}
      {product.glazingItems && product.glazingItems.length > 0 && (
        <section id="glazing" className="section-y scroll-mt-40 border-t bg-background">
          <div className="container-site space-y-10">
            <SectionHeading
              eyebrow="Glazing & glass"
              title={`Energy-efficient glazing for ${product.name.toLowerCase()}`}
              description="Engineered to keep heat in, reduce outside noise and protect your privacy where needed."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {product.glazingItems.map((glazing) => (
                <div
                  key={glazing.id}
                  className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-primary/50"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <img
                      src={img(glazing.image)}
                      alt={glazing.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {glazing.rating && (
                      <span className="absolute left-2.5 top-2.5 rounded-md bg-primary px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground shadow-xs">
                        {glazing.rating}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-1">
                        <h3 className="font-display text-base font-bold text-foreground">
                          {glazing.name}
                        </h3>
                        {glazing.uValue && (
                          <span className="text-[0.72rem] font-semibold text-primary">
                            {glazing.uValue}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {glazing.summary}
                      </p>
                    </div>
                    {glazing.features && glazing.features.length > 0 && (
                      <ul className="mt-3.5 space-y-1 border-t pt-2.5 text-[0.75rem] text-muted-foreground">
                        {glazing.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <Check className="h-3 w-3 shrink-0 text-primary" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Colours & finishes */}
      <section id="colours" className="section-y scroll-mt-40 border-t bg-background">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Available colours"
              title="Colours & finishes"
              description="Choose from single shades or dual-colour options with different colours inside and outside to match your interior décor."
            />
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="rounded-md border bg-secondary/50 px-3 py-1.5 font-medium">✓ Durable powder coat & foiled finishes</span>
              <span className="rounded-md border bg-secondary/50 px-3 py-1.5 font-medium">✓ UV-stable colourfast pigments</span>
              <span className="rounded-md border bg-secondary/50 px-3 py-1.5 font-medium">✓ Easy-clean wipe-down surface</span>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-card">
            <div className="flex items-center gap-4">
              <span
                className="h-16 w-16 shrink-0 rounded-md border shadow-sm"
                style={{
                  background: colour.secondaryHex
                    ? `linear-gradient(135deg, ${colour.hex} 50%, ${colour.secondaryHex} 50%)`
                    : colour.hex,
                }}
              />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {colour.isDual ? "Selected dual-colour shade" : "Selected colour"}
                </p>
                <p className="text-lg font-bold">{colour.name}</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Two-colour / dual shades</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {DUAL_COLOURS.slice(0, 6).map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setColour(d)}
                    aria-pressed={colour.name === d.name}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border p-2 text-left transition-all cursor-pointer",
                      colour.name === d.name ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-foreground/30",
                    )}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-md border shadow-sm"
                      style={{ background: `linear-gradient(135deg, ${d.hex} 50%, ${d.secondaryHex} 50%)` }}
                    />
                    <span className="truncate text-xs font-medium">{d.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Single colours</p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colours.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={colour.name === c.name}
                    onClick={() => setColour(c)}
                    className={cn(
                      "h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer",
                      colour.name === c.name ? "border-primary ring-4 ring-primary/20" : "border-border",
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <Button asChild variant="outline" className="mt-6">
              <Link to="/visualiser">
                <Palette className="mr-1.5 h-4 w-4" /> Try both colours in the visualiser
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="section-y scroll-mt-40">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Technical" title="Product specifications" description="Typical specifications. Your surveyor will confirm the exact figures for your home." />
          <dl className="divide-y rounded-md border">
            {product.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-2 gap-4 p-4 text-sm">
                <dt className="font-semibold">{s.label}</dt>
                <dd className="text-muted-foreground">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>



      {/* Installation & maintenance */}
      <section id="installation" className="section-y scroll-mt-40">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Installation" title="How we install" />
            <ol className="mt-8 space-y-5">
              {product.installation.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                  <p className="pt-1 text-muted-foreground">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow="Maintenance" title="Caring for your product" />
            <ul className="mt-8 space-y-4">
              {product.maintenance.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <Wrench className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-muted-foreground">{s}</p>
                </li>
              ))}
            </ul>
            <Link to="/support/product-care" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
              Read our full care guides →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="section-y scroll-mt-40 bg-secondary">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="FAQs" title="Questions, answered" />
          <Accordion type="single" collapsible className="rounded-md bg-background px-6 shadow-card">
            {product.faqs.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Reviews */}
      {showReviews && (
        <section id="reviews" className="section-y scroll-mt-40">
          <div className="container-site">
            <SectionHeading eyebrow="Customer reviews" title={`What customers say about our ${category.name.toLowerCase()}`} />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <div key={r.id} className="rounded-md border p-6">
                  <Stars rating={r.rating} />
                  <h3 className="mt-3 font-bold">“{r.title}”</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
                  <p className="mt-4 text-xs font-semibold">
                    {r.name} · <span className="font-normal text-muted-foreground">{new Date(r.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span>
                  </p>
                </div>
              ))}
            </div>
            <a
              href={SITE.trustpilot}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-sm font-semibold text-primary hover:underline"
            >
              Read the rest in review in Trustpilot →
            </a>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-y bg-secondary">
          <div className="container-site">
            <SectionHeading eyebrow="You may also like" title="Related products" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Materials Showcase */}
      {siblingMaterials.length > 0 && (
        <section className="section-y border-t bg-card/40">
          <div className="container-site">
            <div className="flex flex-col justify-between gap-2 border-b pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Explore the range</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Other {category.name.toLowerCase()} materials
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Compare other made-to-measure materials in our {category.name.toLowerCase()} range.
                </p>
              </div>
              <Link
                to="/products/$category"
                params={{ category: category.slug }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                View all {category.name.toLowerCase()} <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {siblingMaterials.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Get a quote for ${product.name.toLowerCase()}`} />
    </>
  );
}
