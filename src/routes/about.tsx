import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Hammer, HeartHandshake, PencilRuler, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/HomeSections";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo({
      title: "About us",
      description:
        "Beri Nyuy Group designs, manufactures and installs premium windows, doors and living spaces — with our own trained teams at every stage.",
    }),
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: PencilRuler, title: "Designed around you", text: "Every product is made to measure for your home — never off the shelf." },
  { icon: Hammer, title: "Our own installers", text: "Trained, insured teams we know by name — never anonymous subcontractors." },
  { icon: ShieldCheck, title: "Quality without shortcuts", text: "Premium materials, recognised standards and written guarantees." },
  { icon: HeartHandshake, title: "Aftercare that lasts", text: "Servicing, parts and support long after the installation is finished." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Beri Nyuy Group"
        title="Homes built to make you proud"
        description="We design, manufacture and install premium windows, doors and living spaces — controlling every stage so the quality you’re promised is the quality you get."
        image={img("installers")}
        crumbs={[{ label: "About us" }]}
      >
        <Button asChild size="lg">
          <Link to="/quote">Get a free quote</Link>
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Craftsmanship, from first sketch to final clean-up</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Beri Nyuy Group began with a simple frustration: too many homeowners were let down by pushy salespeople, vague quotes and poor workmanship. We set out to do
              the opposite — honest advice, clear written quotes and installations we’d be happy to put our own name on.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Today our designers, surveyors, factory team and installers work as one, so nothing gets lost between the first conversation and the final walkthrough.
            </p>
            <Button asChild variant="outline" className="mt-8">
              <Link to="/inspiration">
                See our work <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <img src={img("traditionalHome")} alt="A period home with replacement sash windows" className="aspect-[4/3] w-full rounded-md object-cover shadow-card" />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-secondary">
        <div className="container-site">
          <SectionHeading eyebrow="What we stand for" title="The values behind every installation" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="rounded-md border bg-background p-7 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-primary">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      <section className="section-y bg-ink text-ink-foreground">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow eyebrow-light">Standards</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Accredited, insured and accountable</h2>
            <p className="mt-4 text-ink-muted">
              We work to recognised industry standards for energy performance, security and installation quality — and every job is backed by a written guarantee.
            </p>
            <Button asChild variant="outlineLight" className="mt-8">
              <Link to="/accreditations">
                Our accreditations <ArrowRight />
              </Link>
            </Button>
          </div>
          <img src={img("afterHome")} alt="A finished exterior transformation" className="aspect-[4/3] w-full rounded-md object-cover" />
        </div>
      </section>

      <CtaBand title="Let’s talk about your home" />
    </>
  );
}
