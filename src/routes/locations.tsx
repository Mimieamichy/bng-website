import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge } from "@/components/sections/primitives";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: seo({
      title: "Our locations & service area",
      description: "Find BERI Home Improvement — our head office, opening hours and the areas our design consultants and installers cover.",
    }),
  }),
  component: LocationsPage,
});

const AREAS = ["City centre and suburbs", "Surrounding towns and villages", "Wider region by arrangement — just ask"];

function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Where to find us"
        description="Our surveyors and installers come to you — here’s where we’re based and the areas we cover."
        crumbs={[{ label: "Locations" }]}
      >
        <DemoBadge>Placeholder — confirm your real locations and service area</DemoBadge>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid gap-6 lg:grid-cols-3">
          <div className="rounded-md border bg-background p-7 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <MapPin className="h-5 w-5 text-primary" /> Head office
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">{SITE.address}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-2.5 font-semibold hover:text-primary">
                  <Phone className="h-4 w-4 text-primary" /> {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 font-semibold hover:text-primary">
                  <Mail className="h-4 w-4 text-primary" /> {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-md border bg-background p-7 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Clock className="h-5 w-5 text-primary" /> Opening hours
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SITE.hours.map((h) => (
                <li key={h.days} className="flex items-center justify-between gap-4 border-b pb-2 last:border-0">
                  <span className="text-muted-foreground">{h.days}</span>
                  <span className="font-semibold">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border bg-background p-7 shadow-card">
            <h2 className="font-display text-lg font-bold">Areas we cover</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {AREAS.map((a) => (
                <li key={a} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {a}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6">
              <Link to="/quote">
                Check your address <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand title="Not sure if we cover your area?" description="Ask us — for larger projects we regularly travel further. Get a free quote and we’ll confirm." />
    </>
  );
}
