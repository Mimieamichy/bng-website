import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, BadgeCheck, ClipboardList, Hammer, HeartHandshake, Paintbrush, PencilRuler, ShieldCheck, Sparkles, Truck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { REVIEWS, averageRating } from "@/data/reviews";
import { Reveal, SectionHeading, Stars } from "./primitives";

export const TRUST_POINTS = [
  { icon: ShieldCheck, title: "Product guarantees", text: "Written guarantees on every installation" },
  { icon: BadgeCheck, title: "Quality standards", text: "Products built to recognised standards" },
  { icon: HeartHandshake, title: "Customer satisfaction", text: "Aftercare that doesn’t end at handover" },
  { icon: Hammer, title: "Professional installation", text: "Professional trained installers" },
];

export function TrustBar() {
  return (
    <section className="border-b bg-background">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_POINTS.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.05} className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
              <t.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold">{t.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{t.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const WHY = [
  { icon: Sparkles, title: "Quality materials", text: "Premium profiles, high-performance glazing and hardware selected for longevity." },
  { icon: Hammer, title: "Professional installation", text: "Professional trained installers." },
  { icon: PencilRuler, title: "Custom designs", text: "Every product is made to measure and configured to your home." },
  { icon: ClipboardList, title: "Competitive pricing", text: "Clear, itemised quotes with no pressure and no hidden extras." },
  { icon: Wrench, title: "After-sales support", text: "A dedicated care team for ongoing servicing and support." },
  { icon: ShieldCheck, title: "Product warranties", text: "Written guarantees that give you lasting peace of mind." },
];

export function WhyChooseUs() {
  return (
    <section className="section-y bg-ink text-ink-foreground">
      <div className="container-site">
        <SectionHeading
          tone="dark"
          eyebrow="Why choose BERI"
          title="Built with pride. Installed with care."
          description="We design, supply and install — so the quality you’re promised is the quality you get."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-md bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05} className="bg-ink p-8 transition-colors hover:bg-ink-soft">
              <w.icon className="h-7 w-7 text-primary-bright" />
              <h3 className="mt-5 text-xl font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { icon: ClipboardList, title: "Request a quote", text: "Tell us about your project online or by phone." },
  { icon: PencilRuler, title: "Design consultation", text: "A free home visit to measure, advise and show samples." },
  { icon: Truck, title: "Made to measure", text: "Your products are supplied to your exact specification." },
  { icon: Hammer, title: "Expert installation", text: "Fitted by our own team, with minimal disruption." },
  { icon: Paintbrush, title: "Aftercare", text: "Handover, guarantee documents and ongoing support." },
];

export function ProcessSteps() {
  return (
    <section className="section-y bg-background">
      <div className="container-site">
        <SectionHeading eyebrow="How it works" title="Our installation process" description="Five clear steps from first conversation to finished home." />
        <ol className="mt-14 grid gap-8 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <li className="relative">
                <div className="flex items-center gap-3">
                  <span className="font-display text-5xl font-black text-primary/15">{String(i + 1).padStart(2, "0")}</span>
                  {i < STEPS.length - 1 && <span className="hidden h-px flex-1 bg-border md:block" aria-hidden />}
                </div>
                <s.icon className="mt-3 h-6 w-6 text-primary" />
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TestimonialsStrip() {
  const featured = REVIEWS.filter((r) => r.rating === 5).slice(0, 3);
  const avg = averageRating();
  return (
    <section className="section-y bg-secondary">
      <div className="container-site">
        <SectionHeading
          eyebrow="Customer stories"
          title="What homeowners say"
          action={
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl font-black">{avg}</span>
                <Stars rating={avg} />
              </div>
            </div>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08} className="flex flex-col rounded-md bg-background p-7 shadow-card">
              <Stars rating={r.rating} />
              <h3 className="mt-4 text-lg font-bold">“{r.title}”</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              <div className="mt-6 flex items-center justify-between border-t pt-4 text-xs">
                <span className="font-semibold">{r.name}</span>
                <span className="text-muted-foreground">{r.category}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Button asChild variant="outline">
            <a
              href={SITE.trustpilot}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              Read the rest in review in Trustpilot <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export const ACCREDITATION_AREAS = [
  { title: "Window energy rating", text: "Products tested for thermal performance" },
  { title: "Security standards", text: "Locking systems tested against forced entry" },
  { title: "Installer competence", text: "Fitters registered with the relevant competent-person scheme" },
  { title: "Quality management", text: "Documented manufacturing quality processes" },
  { title: "Health & safety", text: "Safe working practices on every site" },
];

export function AccreditationsStrip() {
  return (
    <section className="border-y bg-background">
      <div className="container-site py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <a rel="nofollow" href="http://www.iwa.biz" target="_blank" className="shrink-0 transition-opacity hover:opacity-80">
              <img
                src="/IWA_logo.png"
                alt="IWA Approved Installer"
                className="h-10 w-auto object-contain"
              />
            </a>
            <div>
              <p className="eyebrow">Accreditations & standards</p>
              <p className="mt-1 text-sm text-muted-foreground">Certified IWA Approved Installer with deposit and guarantee insurance.</p>
            </div>
          </div>
          <Link to="/accreditations" className="text-sm font-semibold text-primary hover:underline">
            Learn about our standards →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          {ACCREDITATION_AREAS.map((a) => (
            <div key={a.title} className="flex flex-col items-center justify-center rounded-md border border-dashed px-4 py-6 text-center">
              <BadgeCheck className="h-6 w-6 text-primary" />
              <p className="mt-2 font-display text-sm font-bold">{a.title}</p>
              <p className="mt-1 text-[0.7rem] text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
