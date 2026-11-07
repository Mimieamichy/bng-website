import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { DemoBadge } from "@/components/sections/primitives";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: seo({
      title: "Cookie policy",
      description: "How Beri Nyuy Group uses cookies and similar technologies on this website.",
    }),
  }),
  component: CookiesPage,
});

const SECTIONS = [
  {
    heading: "What cookies we use",
    paragraphs: [
      "This website uses only the essential storage needed to make features work — for example remembering your visualiser design so it’s still there when you request a quote.",
    ],
  },
  {
    heading: "What we don’t do",
    paragraphs: [
      "We don’t use advertising or cross-site tracking cookies, and we don’t sell or share browsing data with advertisers.",
    ],
  },
  {
    heading: "Managing cookies",
    paragraphs: [
      "You can clear or block cookies and site storage at any time in your browser settings. Blocking essential storage may stop features like the visualiser from working as expected.",
    ],
  },
  {
    heading: "Questions",
    paragraphs: [`If you have any questions about how this site uses cookies, email ${SITE.email}.`],
  },
];

function CookiesPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Cookie policy" description="How this website uses cookies and similar technologies." crumbs={[{ label: "Cookie policy" }]} size="sm">
        <DemoBadge>Placeholder — confirm your real cookie usage before launch</DemoBadge>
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
