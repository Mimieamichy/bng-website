import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge } from "@/components/sections/primitives";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: seo({
      title: "Terms & conditions",
      description: "The terms that apply when you request a quote from or place an order with Beri Nyuy Group.",
    }),
  }),
  component: TermsPage,
});

const SECTIONS = [
  {
    heading: "Quotes and orders",
    paragraphs: [
      "Every quote we provide is free, itemised and without obligation. A contract is formed only when you accept a written quotation and we confirm your order in writing.",
    ],
  },
  {
    heading: "Surveys and manufacture",
    paragraphs: [
      "Because our products are made to measure, manufacture begins only after a professional survey confirms the final specification. We’ll agree the specification with you before anything is made.",
    ],
  },
  {
    heading: "Payment",
    paragraphs: [
      "Payment terms are set out clearly in your written quotation, including any deposit and stage payments. We accept bank transfer and card payments.",
    ],
  },
  {
    heading: "Installation",
    paragraphs: [
      "We’ll agree installation dates with you in advance and keep you informed of any changes, for example due to severe weather. We ask that someone is present at the start and end of each installation day.",
    ],
  },
  {
    heading: "Guarantees and aftercare",
    paragraphs: [
      "Your products and our workmanship are covered by written guarantees confirmed in your quotation. Aftercare, servicing and claims are handled through our support centre.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [`Questions about these terms? Email ${SITE.email} or call ${SITE.phone} and we’ll be happy to explain anything.`],
  },
];

function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & conditions" description="The terms that apply to quotes and orders with us." crumbs={[{ label: "Terms & conditions" }]} size="sm">
        <DemoBadge>Placeholder — have your real terms reviewed before launch</DemoBadge>
      </PageHero>

      <section className="section-y">
        <div className="container-site max-w-3xl">
          {SECTIONS.map((s, i) => (
            <div key={s.heading} className={i === 0 ? "" : "mt-10"}>
              <h2 className="text-2xl font-extrabold">{s.heading}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="mt-4 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-12 border-t pt-6 text-sm text-muted-foreground">Last updated: November 2026.</p>
        </div>
      </section>
    </>
  );
}
