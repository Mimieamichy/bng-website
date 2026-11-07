import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Palette, Phone, Wrench, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/sections/ProductCard";
import { DemoBadge, Reveal, SectionHeading, Stars } from "@/components/sections/primitives";
import { COLOURS, DUAL_COLOURS, getCategory, getProduct, getRelatedProducts, type Colour } from "@/data/products";
import { REVIEWS } from "@/data/reviews";
import { SITE } from "@/data/site";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/products/$category/$product")({
  loader: ({ params }) => {
    const product = getProduct(params.category, params.product);
    const category = getCategory(params.category);
    if (!product || !category) throw notFound();
    return { product, category };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({ title: `${loaderData.product.name} — ${loaderData.category.name}`, description: loaderData.product.summary })
      : [{ title: "Product not found | Beri Nyuy Group" }, { name: "robots", content: "noindex" }],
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

const SECTION_NAV = [
  ["overview", "Overview"],
  ["styles", "Styles & colours"],
  ["specs", "Specifications"],
  ["gallery", "Gallery"],
  ["installation", "Installation & care"],
  ["faqs", "FAQs"],
  ["reviews", "Reviews"],
] as const;

function ProductPage() {
  const { product, category } = Route.useLoaderData();
  const [colour, setColour] = useState<Colour>(product.colours[0] ?? COLOURS.white);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const related = getRelatedProducts(product);
  const reviews = REVIEWS.filter((r) => r.category === (category.name === "Roofline & Cladding" ? "Roofline & Cladding" : category.name)).slice(0, 3);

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
          {SECTION_NAV.map(([id, label]) => (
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
            <div className="mt-8">
              <p className="text-sm font-semibold">Available materials</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.materials.map((m) => (
                  <span key={m} className="rounded-sm border px-3 py-1.5 text-sm">
                    {m}
                  </span>
                ))}
              </div>
            </div>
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

      {/* Styles & colours */}
      <section id="styles" className="section-y scroll-mt-40 bg-secondary">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Available styles" title="Find your style" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.styles.map((s) => (
                <li key={s} className="flex items-center gap-3 rounded-md bg-background p-4 font-semibold shadow-card">
                  <span className="h-2 w-2 rounded-full bg-primary" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Available colours" title="Colours & finishes" />
            <div className="mt-8 rounded-md bg-background p-6 shadow-card">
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
                      className={`flex items-center gap-2 rounded-lg border p-2 text-left transition-all ${colour.name === d.name ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-foreground/30"}`}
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
                      className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${colour.name === c.name ? "border-primary ring-4 ring-primary/20" : "border-border"}`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <Button asChild variant="outline" className="mt-6">
                <Link to="/visualiser">
                  <Palette /> Try both colours in the visualiser
                </Link>
              </Button>
            </div>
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

      {/* Gallery */}
      <section id="gallery" className="section-y scroll-mt-40 bg-ink text-ink-foreground">
        <div className="container-site">
          <SectionHeading tone="dark" eyebrow="Gallery" title={`${product.name} in real homes`} />
          <div className="mt-10 grid gap-3 md:grid-cols-4 md:grid-rows-2">
            {product.gallery.map((g, i) => (
              <button
                key={`${g}-${i}`}
                type="button"
                onClick={() => setLightbox(i)}
                className={`group overflow-hidden rounded-md ${i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""}`}
                aria-label={`Open image ${i + 1}`}
              >
                <img src={img(g)} alt="" loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence>
          {lightbox !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4"
              role="dialog"
              aria-modal="true"
              onClick={() => setLightbox(null)}
            >
              <button type="button" aria-label="Close" className="absolute right-4 top-4 p-2" onClick={() => setLightbox(null)}>
                <X className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Previous"
                className="absolute left-4 p-2"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox - 1 + product.gallery.length) % product.gallery.length);
                }}
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <motion.img key={lightbox} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} src={img(product.gallery[lightbox] ?? product.image)} alt="" className="max-h-[85vh] max-w-full rounded-md" onClick={(e) => e.stopPropagation()} />
              <button
                type="button"
                aria-label="Next"
                className="absolute right-4 p-2"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox + 1) % product.gallery.length);
                }}
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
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
      <section id="reviews" className="section-y scroll-mt-40">
        <div className="container-site">
          <SectionHeading eyebrow="Customer reviews" title={`What customers say about our ${category.name.toLowerCase()}`} action={<DemoBadge />} />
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
          <Link to="/reviews" className="mt-8 inline-block text-sm font-semibold text-primary hover:underline">
            Read all reviews →
          </Link>
        </div>
      </section>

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

      <CtaBand title={`Get a quote for ${product.name.toLowerCase()}`} />
    </>
  );
}
