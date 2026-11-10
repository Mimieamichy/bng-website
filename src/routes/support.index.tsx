import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, LifeBuoy, Package, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/primitives";
import { FAQ_TOPICS, SUPPORT_FAQS, type FaqTopic } from "@/data/faqs";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/support/")({
  head: () => ({
    meta: seo({
      title: "Support centre",
      description:
        "Help with quotes, installation, guarantees and aftercare — browse our FAQs, book a service visit, report an issue or order replacement parts.",
    }),
  }),
  component: SupportPage,
});

const PAGE_LINKS = [
  { icon: Sparkles, title: "Product care guides", text: "Keep your windows, doors and roofline looking their best.", to: "/support/product-care" },
  { icon: ShieldCheck, title: "Guarantees", text: "What your guarantee covers and how to make a claim.", to: "/guarantees" },
] as const;

const SECTION_LINKS = [
  { icon: CalendarCheck, title: "Book a service visit", text: "Adjustments, servicing and health checks.", href: "#service" },
  { icon: Wrench, title: "Report an issue", text: "Something not right? Tell us and we’ll put it right.", href: "#issue" },
  { icon: Package, title: "Replacement parts", text: "Handles, keys, cylinders, hinges and seals.", href: "#parts" },
] as const;

function SupportPage() {
  const [topic, setTopic] = useState<FaqTopic | "All">("All");
  const faqs = topic === "All" ? SUPPORT_FAQS : SUPPORT_FAQS.filter((f) => f.topic === topic);

  return (
    <>
      <PageHero
        eyebrow="Support centre"
        title="Help that doesn’t end at handover"
        description="Answers to common questions, plus servicing, repairs and replacement parts for your BERI Home Improvement products."
        crumbs={[{ label: "Support" }]}
      />

      <section className="section-y">
        <div className="container-site">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PAGE_LINKS.map((l) => (
              <Link key={l.title} to={l.to} className="group rounded-md border p-5 transition-colors hover:border-primary">
                <l.icon className="h-6 w-6 text-primary" />
                <h2 className="mt-3 font-bold group-hover:text-primary">{l.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{l.text}</p>
              </Link>
            ))}
            {SECTION_LINKS.map((l) => (
              <a key={l.title} href={l.href} className="group rounded-md border p-5 transition-colors hover:border-primary">
                <l.icon className="h-6 w-6 text-primary" />
                <h2 className="mt-3 font-bold group-hover:text-primary">{l.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{l.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-secondary">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title="Common questions" description="Can’t find what you need? Send us a message below and we’ll help." />
            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter questions by topic">
              {(["All", ...FAQ_TOPICS] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                    topic === t ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground/40",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <Accordion type="single" collapsible className="rounded-md bg-background px-6 shadow-card">
            {faqs.map((f) => (
              <AccordionItem key={f.id} value={f.id}>
                <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site space-y-16">
          <div id="service" className="grid scroll-mt-40 gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">Servicing</p>
              <h2 className="mt-3 text-3xl font-extrabold">Book a service visit</h2>
              <p className="mt-3 text-muted-foreground">
                Stiff hinges, dropping doors or a yearly health check — our engineers service BERI Home Improvement products and, in many cases, products fitted by others.
              </p>
            </div>
            <div className="rounded-md border bg-background p-6 shadow-card sm:p-8">
              <EnquiryForm
                kind="service_visit"
                submitLabel="Request a service visit"
                messageLabel="Describe what needs attention"
                extraFields={[
                  { name: "order", label: "Order number (if known)" },
                  { name: "preferredDate", label: "Preferred visit date", placeholder: "e.g. weekday mornings" },
                ]}
              />
            </div>
          </div>

          <div id="issue" className="grid scroll-mt-40 gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">Repairs</p>
              <h2 className="mt-3 text-3xl font-extrabold">Report an issue</h2>
              <p className="mt-3 text-muted-foreground">
                If something isn’t right with your installation, tell us here. Have your order number ready if you can — we’ll prioritise getting it sorted.
              </p>
            </div>
            <div className="rounded-md border bg-background p-6 shadow-card sm:p-8">
              <EnquiryForm
                kind="report_issue"
                submitLabel="Report the issue"
                messageLabel="Describe the issue"
                extraFields={[
                  { name: "product", label: "Product affected", required: true, placeholder: "e.g. Front door, bedroom window" },
                  { name: "order", label: "Order number (if known)" },
                ]}
              />
            </div>
          </div>

          <div id="parts" className="grid scroll-mt-40 gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">Spares</p>
              <h2 className="mt-3 text-3xl font-extrabold">Order replacement parts</h2>
              <p className="mt-3 text-muted-foreground">
                Handles, keys, cylinders, hinges and seals — tell us what you need and we’ll confirm availability and price.
              </p>
            </div>
            <div className="rounded-md border bg-background p-6 shadow-card sm:p-8">
              <EnquiryForm
                kind="replacement_parts"
                submitLabel="Request parts"
                messageLabel="Anything else about the part"
                messageRequired={false}
                extraFields={[
                  { name: "part", label: "Part needed", required: true, placeholder: "e.g. Patio door handle in white" },
                  { name: "order", label: "Order number (if known)" },
                ]}
              />
            </div>
          </div>

          <p className="flex items-center gap-3 rounded-md bg-accent p-4 text-sm text-accent-foreground">
            <LifeBuoy className="h-5 w-5 shrink-0" /> For anything else, use our contact page or call the team — we’re happy to help.
          </p>
        </div>
      </section>

      <CtaBand title="Thinking about a new project?" />
    </>
  );
}
