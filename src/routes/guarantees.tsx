import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge, Reveal, SectionHeading } from "@/components/sections/primitives";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/guarantees")({
  head: () => ({
    meta: seo({
      title: "Guarantees & aftercare",
      description: "Every Beri Nyuy Group installation comes with a written guarantee and a dedicated aftercare team for servicing, repairs and parts.",
    }),
  }),
  component: GuaranteesPage,
});

const COVERED = [
  "Frames and profiles against manufacturing defects",
  "Sealed glazing units against failure between the panes",
  "Hardware, locks and hinges",
  "Our installation workmanship",
];

const NOT_COVERED = [
  "Accidental damage or misuse",
  "Wear items such as seals and lubricants beyond the initial period",
  "Damage from alterations made by others",
  "Issues reported without reasonable maintenance (see our care guides)",
];

function GuaranteesPage() {
  return (
    <>
      <PageHero
        eyebrow="Guarantees"
        title="A written guarantee on every job"
        description="Exact terms vary by product and are confirmed in your quotation — and our aftercare team is here long after installation day."
        crumbs={[{ label: "Guarantees" }]}
      >
        <DemoBadge>Demo terms — confirm your real guarantee wording</DemoBadge>
      </PageHero>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading eyebrow="What’s covered" title="The essentials, in plain English" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-md border bg-background p-7 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <ShieldCheck className="h-5 w-5 text-primary" /> Typically covered
              </h2>
              <ul className="mt-5 space-y-3">
                {COVERED.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="rounded-md border bg-background p-7 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <X className="h-5 w-5 text-destructive" /> Typically not covered
              </h2>
              <ul className="mt-5 space-y-3">
                {NOT_COVERED.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 rounded-md bg-secondary p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <h2 className="text-xl font-extrabold">Need to make a claim?</h2>
              <p className="mt-2 text-muted-foreground">
                Report the issue through our support centre with your order number and we’ll arrange an inspection or repair. Your guarantee documents are provided at
                handover — keep them somewhere safe.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg">
                <Link to="/support">
                  Visit the support centre <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/support/product-care">Care guides</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
