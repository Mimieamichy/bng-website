import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { ACCREDITATION_AREAS } from "@/components/sections/HomeSections";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge, Reveal, SectionHeading } from "@/components/sections/primitives";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/accreditations")({
  head: () => ({
    meta: seo({
      title: "Accreditations & standards",
      description: "The standards behind every BERI Home Improvement installation — energy performance, security, installer competence and quality management.",
    }),
  }),
  component: AccreditationsPage,
});

function AccreditationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Accreditations"
        title="Standards you can hold us to"
        description="We build and install to recognised industry standards — and we’re happy to show the paperwork for every one of them."
        crumbs={[{ label: "Accreditations" }]}
      >
        <DemoBadge>Placeholder — add your official certification details</DemoBadge>
      </PageHero>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our commitments"
            title="What our standards cover"
            description="Each area below is independently assessed. Replace these placeholders with your official certification logos and registration numbers once confirmed."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACCREDITATION_AREAS.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="rounded-md border bg-background p-7 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-primary">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-lg font-bold">{a.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}.</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-md bg-secondary p-8">
            <h2 className="text-xl font-extrabold">Ask to see our certificates</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Your design consultant will bring copies of current certificates and insurance details to your free home survey — or ask us to email them before you book.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
