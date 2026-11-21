import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Palette, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CtaBand } from "@/components/sections/CtaBand";
import { AccreditationsStrip, ProcessSteps, TestimonialsStrip, TrustBar, WhyChooseUs } from "@/components/sections/HomeSections";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
import { ProductPreview } from "@/components/visualiser/ProductPreview";
import { ARTICLES } from "@/data/articles";
import { CATEGORIES, getProductsByCategory, PRODUCTS, type CategorySlug, type Product } from "@/data/products";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { DEFAULT_CONFIG } from "@/stores/visualiser-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo({
      title: "BERI Home Improvement — Premium Windows, Doors & Living Spaces",
      description:
        "Made-to-measure windows, doors, conservatories, garden rooms, garage doors and roofline, designed, supplied and installed by BERI Home Improvement. Get a free, no-obligation quote.",
    }),
  }),
  component: HomePage,
});

const FEATURED_ALL_SLUGS = [
  "upvc-windows",
  "aluminium-windows",
  "composite-doors",
  "aluminium-doors",
  "garden-rooms",
  "roller-garage-doors",
];

const FEATURED_BY_CATEGORY: Record<CategorySlug, string[]> = {
  windows: ["upvc-windows", "aluminium-windows", "timber-windows"],
  doors: ["composite-doors", "upvc-doors", "aluminium-doors"],
  "living-spaces": ["conservatories", "garden-rooms"],
  "garage-doors": ["roller-garage-doors", "sectional-garage-doors", "up-and-over-garage-doors", "side-hinged-garage-doors"],
  "roofline-cladding": ["fascias", "guttering", "exterior-cladding"],
};

function HomePage() {
  const [featuredCategory, setFeaturedCategory] = useState<string>("all");

  const featuredProducts: Product[] =
    featuredCategory === "all"
      ? FEATURED_ALL_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!).filter(Boolean)
      : (FEATURED_BY_CATEGORY[featuredCategory as CategorySlug] ?? [])
          .map((slug) => PRODUCTS.find((p) => p.slug === slug)!)
          .filter(Boolean);

  return (
    <>
      <Hero />
      <TrustBar />

      {/* Product categories matching navbar */}
      <section className="section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our products"
            title="Everything your home needs, under one roof"
            description="Explore our complete range matching our main product categories — each made to measure and installed by our certified team."
          />

          {/* 5 Navbar Category Showcase Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => {
              const products = getProductsByCategory(c.slug);
              return (
                <Reveal key={c.slug} delay={i * 0.06}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-primary/40">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                      <img
                        src={img(c.image)}
                        alt={c.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <h3 className="font-display text-xl font-bold">{c.name}</h3>
                        <p className="line-clamp-1 text-xs text-white/80">{c.tagline}</p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {c.description}
                        </p>

                        {/* Material types pills */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {products.map((p) => (
                            <Link
                              key={p.slug}
                              to="/products/$category/$product"
                              params={{ category: c.slug, product: p.slug }}
                              className="rounded-md border bg-secondary/50 px-2 py-0.5 text-[0.72rem] font-medium text-foreground/85 transition-colors hover:border-primary hover:text-primary"
                            >
                              {p.shortName || p.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 border-t border-border/60 pt-4">
                        <Link
                          to="/products/$category"
                          params={{ category: c.slug }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                        >
                          Explore all {c.name.toLowerCase()} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products matching navbar categories */}
      <section className="section-y bg-secondary">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionHeading
                eyebrow="Featured"
                title="Our most-loved products"
                description="Top-rated designs from across our window, door, living space, garage door, and roofline collections."
              />
            </div>
            {/* Category tabs matching navbar */}
            <div className="flex flex-wrap gap-1.5 rounded-lg border bg-background/80 p-1 text-xs sm:text-sm font-medium">
              <button
                type="button"
                onClick={() => setFeaturedCategory("all")}
                className={cn(
                  "rounded-md px-3 py-1.5 transition-colors cursor-pointer",
                  featuredCategory === "all"
                    ? "bg-secondary font-semibold text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setFeaturedCategory(c.slug)}
                  className={cn(
                    "rounded-md px-3 py-1.5 transition-colors cursor-pointer",
                    featuredCategory === c.slug
                      ? "bg-secondary font-semibold text-primary shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {featuredProducts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <ProductCard product={p} showGroup />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Visualiser teaser */}
      <section className="section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Product visualiser</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">Design your door, window or garage door in minutes</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose a style, try every colour, add glass and hardware — then save your design or send it straight to us for a quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/visualiser">
                  <Palette /> Start designing
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/brochure">Request a brochure</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-3 gap-3">
            {[
              { ...DEFAULT_CONFIG },
              { ...DEFAULT_CONFIG, style: "Traditional", colour: "Midnight Navy", colourHex: "#1F2A44", hardware: "Polished Gold", hardwareHex: "#C9A24A" },
              { ...DEFAULT_CONFIG, style: "Georgian", colour: "Chartwell Green", colourHex: "#9DAF9A", glass: "Georgian bar" },
            ].map((c, i) => (
              <Link key={i} to="/visualiser" className="aspect-[4/5] overflow-hidden rounded-md border bg-secondary transition-transform hover:-translate-y-1">
                <ProductPreview config={c} />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Before and after */}
      <section className="section-y bg-ink text-ink-foreground">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="eyebrow eyebrow-light">Before & after</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">A tired bungalow, transformed in five days</h2>
            <p className="mt-4 text-ink-muted">
              New anthracite windows, a composite front door and a complete roofline replacement. Drag the slider to compare.
            </p>
            <Button asChild variant="outlineLight" className="mt-8">
              <Link to="/inspiration/$slug" params={{ slug: "bungalow-full-exterior-refresh" }}>
                See the project <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <BeforeAfter before={img("beforeHome")} after={img("afterHome")} alt="Bungalow exterior" />
          </Reveal>
        </div>
      </section>

      <TestimonialsStrip />
      <ProcessSteps />

      {/* Inspiration articles */}
      <section className="section-y bg-secondary">
        <div className="container-site">
          <SectionHeading
            eyebrow="Inspiration & guides"
            title="Ideas for your next project"
            action={
              <Button asChild variant="outline">
                <Link to="/blog">
                  All guides <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ARTICLES.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06}>
                <Link to="/blog/$slug" params={{ slug: a.slug }} className="group block">
                  <div className="aspect-[3/2] overflow-hidden rounded-md">
                    <img src={img(a.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">{a.category}</p>
                  <h3 className="mt-2 text-xl font-bold leading-snug group-hover:text-primary">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AccreditationsStrip />

      {/* Promo banner */}
      <section className="relative isolate overflow-hidden">
        <img src={img("conservatory")} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="container-site py-20 text-ink-foreground lg:py-28">
          <div className="max-w-xl">
            <p className="eyebrow eyebrow-light">This season</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight">Free design consultation on every living space</h2>
            <p className="mt-4 text-ink-foreground/85">Plan your conservatory or garden room with one of our designers — at home or by video call.</p>
            <Button asChild size="lg" variant="light" className="mt-8">
              <Link to="/quote" search={{ category: "living-spaces" }}>
                Book my consultation
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-y">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-3 text-3xl font-extrabold">Get ideas and offers first</h2>
            <p className="mt-2 text-muted-foreground">Seasonal inspiration, buying guides and exclusive offers — once a month.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function Hero() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <motion.img
        src={img("heroHome")}
        alt="A UK brick semi-detached home with upgraded windows and a modern front door"
        width={1920}
        height={1088}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="container-site flex min-h-[640px] flex-col justify-center py-20 lg:min-h-[80vh]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="max-w-3xl">
          <p className="eyebrow eyebrow-light font-bold uppercase tracking-wider text-primary-bright">
            A division of Beri Nyuy Group Limited
          </p>
          <h1 className="mt-3 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            BERI HOME IMPROVEMENT
          </h1>
          <p className="mt-4 text-xl font-bold text-ink-foreground sm:text-2xl">
            Better Homes. Better Living. Built on Trust.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-foreground/85 sm:text-lg">
            Premium windows, doors, conservatories and living spaces — designed, supplied and installed by our professional trained team.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl">
              <Link to="/quote">Get a Free Quote</Link>
            </Button>
            <Button asChild size="xl" variant="outlineLight">
              <Link to="/products">Explore Our Products</Link>
            </Button>
          </div>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (q.trim()) navigate({ to: "/search", search: { q: q.trim() } });
            }}
            className="mt-10 hidden sm:flex max-w-lg items-center gap-2 rounded-md bg-background p-1.5 shadow-lift"
          >
            <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" />
            <label htmlFor="hero-search" className="sr-only">
              Search products
            </label>
            <input
              id="hero-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search e.g. bifold doors, sash windows…"
              className="h-11 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit">Search</Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
