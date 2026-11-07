import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge } from "@/components/sections/primitives";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: seo({
      title: "Privacy policy",
      description: "How Beri Nyuy Group collects, uses and protects your personal information when you use our website and services.",
    }),
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    heading: "Who we are",
    paragraphs: [
      `${SITE.legalName} (“we”, “us”) is the data controller for the personal information you share with us through this website, by phone or during a survey. You can reach us at ${SITE.email} or ${SITE.phone}.`,
    ],
  },
  {
    heading: "What we collect",
    paragraphs: ["When you request a quote, brochure or callback, or contact our support team, we collect the details you give us — typically:"],
    list: ["Your name and contact details (email, telephone, address)", "Details about your property and project", "Your communication preferences"],
  },
  {
    heading: "How we use it",
    paragraphs: ["We use your information only to:"],
    list: [
      "Respond to your enquiry and arrange surveys or installations",
      "Prepare quotes and fulfil orders",
      "Provide aftercare, servicing and guarantee support",
      "Send occasional ideas and offers — only where you’ve opted in",
    ],
  },
  {
    heading: "Sharing and retention",
    paragraphs: [
      "We do not sell your information. We share it only with the team members and trusted service providers needed to deliver your project, and we keep it only for as long as needed for your project, guarantee and legal obligations.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "You can ask us at any time for a copy of the information we hold about you, to correct it, or to delete it where we no longer need it. To make a request, email us and we’ll respond promptly.",
    ],
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" description="How we look after your personal information." crumbs={[{ label: "Privacy policy" }]} size="sm">
        <DemoBadge>Placeholder — have your real policy reviewed before launch</DemoBadge>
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
              {s.list && (
                <ul className="mt-4 space-y-2">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3 text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p className="mt-12 border-t pt-6 text-sm text-muted-foreground">Last updated: November 2026.</p>
        </div>
      </section>
    </>
  );
}
