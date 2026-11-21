import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { ACCREDITATION_AREAS } from "@/components/sections/HomeSections";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, SectionHeading } from "@/components/sections/primitives";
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
      />

      <section className="section-y">
        <div className="container-site">
          {/* IWA Official Accreditation Card */}
          <div className="mb-14 rounded-xl border bg-card p-8 md:p-10 shadow-card">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="shrink-0 text-center">
                <a
                  rel="nofollow"
                  href="http://www.iwa.biz"
                  target="_blank"
                  className="group inline-flex flex-col items-center transition-transform hover:scale-[1.02]"
                >
                  <img
                    src="/IWA_logo.png"
                    alt="Deposit and Guarantee Insurance from IWA - Approved Installer"
                    className="h-24 w-auto max-w-[240px] object-contain drop-shadow-sm"
                  />
                  <span className="mt-2 text-xs font-semibold text-primary group-hover:underline">
                    Verify accreditation on iwa.biz →
                  </span>
                </a>
              </div>
              <div className="text-center md:text-left flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <ShieldCheck className="h-4 w-4" /> Official Certification
                </span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">IWA Approved Installer</h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  We are certified by the Independent Warranty Association (IWA). Every installation is backed by comprehensive Deposit Protection and Insurance Backed Guarantees, giving you complete security from initial survey through to final completion.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-medium text-muted-foreground">
                  <span className="flex items-center gap-1.5">✓ Deposit Protection Insurance</span>
                  <span className="flex items-center gap-1.5">✓ Guarantee Insurance Backing</span>
                  <span className="flex items-center gap-1.5">✓ Fully Vetted & Approved Installer</span>
                </div>
              </div>
            </div>
          </div>

          <SectionHeading
            eyebrow="Our commitments"
            title="What our standards cover"
            description="Each area below is independently assessed to ensure the highest standards of energy efficiency, structural durability, and customer protection."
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
