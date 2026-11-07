import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge, Reveal, SectionHeading } from "@/components/sections/primitives";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/finance")({
  head: () => ({
    meta: seo({
      title: "Finance options",
      description: "Flexible ways to pay for your new windows, doors or living space — ask about finance when you request your free quote.",
    }),
  }),
  component: FinancePage,
});

const POINTS = [
  "Clear, itemised written quote before you commit to anything",
  "Flexible payment options may be available, subject to status",
  "No pressure — take your quote away and decide in your own time",
  "Bank transfer and card payments accepted",
];

const STEPS = [
  { title: "Get your free quote", text: "Tell us about your project and we’ll prepare a clear, itemised written quote." },
  { title: "Talk through options", text: "Your design consultant explains the payment options available for your order, including any finance plans." },
  { title: "Choose what suits you", text: "Decide in your own time — your quote is valid and there’s never any pressure." },
];

function FinancePage() {
  return (
    <>
      <PageHero
        eyebrow="Finance"
        title="Spread the cost, keep the quality"
        description="A warmer, more secure home shouldn’t have to wait. Ask about flexible payment options when you request your free quote."
        crumbs={[{ label: "Finance" }]}
      >
        <DemoBadge>Illustrative only — confirm finance terms before publishing</DemoBadge>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our promise" title="Straightforward about money" />
            <ul className="mt-8 space-y-4">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {p}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8" size="lg">
              <Link to="/quote">
                Get a free quote <ArrowRight />
              </Link>
            </Button>
          </Reveal>

          <div className="rounded-md border bg-secondary p-8">
            <h2 className="text-xl font-extrabold">How it works</h2>
            <ol className="mt-6 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t pt-6 text-xs leading-relaxed text-muted-foreground">
              Finance is subject to status and affordability checks. Terms, rates and availability are confirmed in writing before you commit. This page is a placeholder —
              replace with your regulated finance details and representative example before launch.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
