import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/sections/primitives";
import { ARTICLES, ARTICLE_CATEGORIES } from "@/data/articles";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: seo({
      title: "Guides & ideas for your home",
      description:
        "Buying guides, design ideas and practical maintenance advice on windows, doors, conservatories and more from the BERI Home Improvement team.",
    }),
  }),
  component: BlogPage,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function BlogPage() {
  const [category, setCategory] = useState<string>("All");
  const articles = category === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === category);

  return (
    <>
      <PageHero
        eyebrow="Guides & blog"
        title="Ideas and advice for your next project"
        description="Plain-English buying guides, design inspiration and maintenance checklists from our designers and installers."
        crumbs={[{ label: "Guides & blog" }]}
      />

      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {["All", ...ARTICLE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  category === cat ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground/40",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.06}>
                <Link to="/blog/$slug" params={{ slug: a.slug }} className="group block h-full overflow-hidden rounded-md border bg-background shadow-card">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={img(a.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{a.category}</p>
                    <h2 className="mt-2 text-xl font-bold leading-snug group-hover:text-primary">{a.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
                    <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> {a.readingTime} min read · {formatDate(a.date)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {articles.length === 0 && <p className="mt-12 text-muted-foreground">No guides in this topic yet — check back soon.</p>}
        </div>
      </section>

      <section className="section-y bg-secondary">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-3 text-3xl font-extrabold">New guides, straight to your inbox</h2>
            <p className="mt-2 text-muted-foreground">Seasonal inspiration, buying guides and exclusive offers — once a month.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
