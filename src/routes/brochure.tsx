import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Check } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/brochure")({
  head: () => ({
    meta: seo({
      title: "Request a free brochure",
      description: "Order your free BERI Home Improvement brochure — browse our full range of windows, doors, conservatories, garden rooms, garage doors and roofline at home.",
    }),
  }),
  component: BrochurePage,
});

const INSIDE = [
  "Our full product range with styles, colours and glazing options",
  "Real project photography for inspiration",
  "Energy-efficiency and security explained in plain English",
  "How our survey, supply and installation process works",
];

function BrochurePage() {
  return (
    <>
      <PageHero
        eyebrow="Free brochure"
        title="Ideas worth holding on to"
        description="Tell us where to send your free brochure and we’ll pop it in the post — no obligation, no pushy follow-up."
        crumbs={[{ label: "Brochure" }]}
      />

      <section className="section-y">
        <div className="container-site grid items-start gap-12 lg:grid-cols-2">
          <div>
            <img src={img("heroHome")} alt="A home transformed with new windows and doors" className="aspect-[4/3] w-full rounded-md object-cover shadow-card" />
            <h2 className="mt-8 text-2xl font-extrabold">What’s inside</h2>
            <ul className="mt-4 space-y-3">
              {INSIDE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-3 rounded-md bg-accent p-4 text-sm text-accent-foreground">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0" /> Prefer digital? Leave a note in the form and we’ll email you a copy instead.
            </p>
          </div>

          <div className="rounded-md border bg-background p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-extrabold">Request your copy</h2>
            <div className="mt-6">
              <EnquiryForm
                kind="brochure"
                submitLabel="Request my brochure"
                showAddress
                messageRequired={false}
                messageLabel="Anything we should know? (optional)"
                successTitle="Your brochure is on its way"
                successText="We’ll get your brochure in the post shortly. If you asked for a digital copy, check your inbox."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
