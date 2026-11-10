import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, HeartHandshake, TrendingUp } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/sections/primitives";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: seo({
      title: "Careers",
      description: "Join the BERI Home Improvement team — careers for installers, surveyors, designers and customer care specialists who take pride in their work.",
    }),
  }),
  component: CareersPage,
});

const PERKS = [
  { icon: GraduationCap, title: "Real training", text: "Manufacturer-certified training and time set aside to keep your skills sharp." },
  { icon: TrendingUp, title: "Room to grow", text: "Clear paths from trainee to senior installer, surveyor or team lead." },
  { icon: HeartHandshake, title: "A team that backs you", text: "Your own tools, your own van for field roles, and support that actually answers the phone." },
];

function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do work you’d sign your name to"
        description="We’re always glad to hear from installers, surveyors, designers and customer care people who care about doing the job properly."
        image={img("installers")}
        crumbs={[{ label: "Careers" }]}
      />

      <section className="section-y">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-3">
            {PERKS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="rounded-md border bg-background p-7 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-primary">
                  <p.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-lg font-bold">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-secondary">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Apply</p>
            <h2 className="mt-3 text-3xl font-extrabold">Introduce yourself</h2>
            <p className="mt-3 text-muted-foreground">
              No formal vacancy? No problem — send us your details and the kind of role you’re looking for, and we’ll be in touch when something fits.
            </p>
          </div>
          <div className="rounded-md border bg-background p-6 shadow-card sm:p-8">
            <EnquiryForm
              kind="careers"
              submitLabel="Send my details"
              messageLabel="Tell us about your experience"
              successTitle="Thanks — we’ve got your details"
              successText="If a suitable role comes up, our team will be in touch."
              extraFields={[
                {
                  name: "role",
                  label: "Role you’re interested in",
                  type: "select",
                  options: ["Installer", "Surveyor", "Design consultant", "Customer care", "Production", "Other"],
                  required: true,
                },
                { name: "cv", label: "Link to your CV or profile (optional)", placeholder: "https://…" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
