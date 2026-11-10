import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge, Reveal } from "@/components/sections/primitives";
import { PROJECTS, PROJECT_FILTERS } from "@/data/inspiration";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/inspiration/")({
  head: () => ({
    meta: seo({
      title: "Inspiration — real projects & transformations",
      description:
        "Browse window, door, conservatory and exterior transformation projects from BERI Home Improvement, including before-and-after comparisons.",
    }),
  }),
  component: InspirationPage,
});

function InspirationPage() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]["id"]>("all");
  const projects = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));

  return (
    <>
      <PageHero
        eyebrow="Inspiration"
        title="Projects that spark ideas"
        description="Explore recent installations and full-home transformations — then imagine what we could do for yours."
        crumbs={[{ label: "Inspiration" }]}
      >
        <DemoBadge>Sample projects — replace with real case studies</DemoBadge>
      </PageHero>

      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  filter === f.id ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground/40",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                <Link to="/inspiration/$slug" params={{ slug: p.slug }} className="group block h-full overflow-hidden rounded-md border bg-background shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={img(p.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    {p.before && (
                      <span className="absolute left-3 top-3 rounded-sm bg-primary px-2 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                        Before & after
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="text-lg font-bold leading-snug group-hover:text-primary">{p.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
                    <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {p.location} · {p.duration}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {projects.length === 0 && <p className="mt-12 text-muted-foreground">No projects in this category yet — check back soon.</p>}
        </div>
      </section>

      <CtaBand title="Want a transformation like these?" />
    </>
  );
}
