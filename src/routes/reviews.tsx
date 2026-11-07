import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge, Reveal, Stars } from "@/components/sections/primitives";
import { averageRating, ratingBreakdown, REVIEW_CATEGORIES, REVIEWS } from "@/data/reviews";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: seo({
      title: "Customer reviews",
      description: "Read what homeowners say about Beri Nyuy Group windows, doors, living spaces, garage doors and roofline installations.",
    }),
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const [category, setCategory] = useState<(typeof REVIEW_CATEGORIES)[number]>("All");
  const reviews = category === "All" ? REVIEWS : REVIEWS.filter((r) => r.category === category);
  const avg = averageRating();
  const breakdown = ratingBreakdown();

  return (
    <>
      <PageHero
        eyebrow="Customer reviews"
        title="Rated by the homeowners we work for"
        description="Every review below comes from a completed installation. We publish the good and the bad — it keeps us honest."
        crumbs={[{ label: "Reviews" }]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-md border bg-background px-5 py-3">
            <span className="font-display text-4xl font-black">{avg}</span>
            <div>
              <Stars rating={avg} />
              <p className="mt-1 text-xs text-muted-foreground">Average of {REVIEWS.length} reviews</p>
            </div>
          </div>
          <DemoBadge>Demo reviews — replace with verified feedback</DemoBadge>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <h2 className="font-display text-lg font-bold">Rating breakdown</h2>
            <ul className="mt-4 space-y-2.5">
              {breakdown.map((b) => (
                <li key={b.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-10 shrink-0 font-semibold">{b.stars} ★</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                    <span className="block h-full rounded-full bg-rating" style={{ width: `${REVIEWS.length ? (b.count / REVIEWS.length) * 100 : 0}%` }} />
                  </span>
                  <span className="w-8 text-right text-muted-foreground">{b.count}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-lg font-bold">Filter by product</h2>
            <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {REVIEW_CATEGORIES.map((cat) => (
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
          </aside>

          <div>
            <div className="grid gap-6 md:grid-cols-2">
              {reviews.map((r, i) => (
                <Reveal key={r.id} delay={(i % 2) * 0.06} className="flex flex-col rounded-md border bg-background p-7 shadow-card">
                  <div className="flex items-center justify-between gap-3">
                    <Stars rating={r.rating} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">{r.category}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">“{r.title}”</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                  <p className="mt-6 border-t pt-4 text-xs">
                    <span className="font-semibold">{r.name}</span>{" "}
                    <span className="text-muted-foreground">
                      · {r.location} · {new Date(r.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                    </span>
                  </p>
                </Reveal>
              ))}
            </div>
            {reviews.length === 0 && <p className="text-muted-foreground">No reviews in this category yet.</p>}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to write your own success story?" />
    </>
  );
}
