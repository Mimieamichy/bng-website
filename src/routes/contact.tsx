import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo({
      title: "Contact us",
      description: "Get in touch with the BERI Home Improvement team — call, email or send us a message and we’ll reply within one working day.",
    }),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We’d love to hear about your project"
        description="Send us a message and a member of our team will reply within one working day — or call us for a chat."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-lg font-bold">Talk to us</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a href={SITE.phoneHref} className="flex items-center gap-3 font-semibold hover:text-primary">
                    <Phone className="h-4 w-4 text-primary" /> {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 font-semibold hover:text-primary">
                    <Mail className="h-4 w-4 text-primary" /> {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" /> {SITE.address}
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">Opening hours</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {SITE.hours.map((h) => (
                  <li key={h.days} className="flex items-center justify-between gap-4 border-b pb-2">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary" /> {h.days}
                    </span>
                    <span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-md bg-accent p-4 text-sm text-accent-foreground">
              Need help with an existing installation? Visit our support centre for guarantees, servicing and replacement parts.
            </p>
          </div>

          <div className="rounded-md border bg-background p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-extrabold">Send a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">We reply within one working day.</p>
            <div className="mt-6">
              <EnquiryForm
                kind="contact"
                subjectOptions={["General enquiry", "Quote question", "Installation", "Aftercare & support", "Something else"]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
