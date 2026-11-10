import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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
      title: "About Us | BERI Home Improvement",
      description:
        "Better Homes. Better Living. Built on Trust. Learn how BERI Home Improvement delivers customer-first service, honest communication, and lasting quality for your home.",
    }),
  }),
  component: AboutPage,
});

const WHY_CHOOSE_US = [
  {
    icon: HeartHandshake,
    title: "Customer-first service",
    text: "Your needs and expectations come first at every stage of the project.",
  },
  {
    icon: ShieldCheck,
    title: "Quality matters",
    text: "We believe the details make the difference, ensuring lasting craft in every installation.",
  },
  {
    icon: MessageSquare,
    title: "Honest communication",
    text: "Clear conversations, honest advice, and realistic expectations with no surprises.",
  },
  {
    icon: CircleDollarSign,
    title: "Value you can appreciate",
    text: "We respect your investment and your budget with transparent, fair pricing.",
  },
  {
    icon: CheckCircle2,
    title: "A commitment to trust",
    text: "We aim to make every customer feel completely confident in choosing us.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BERI Home Improvement"
        title="Better Homes. Better Living. Built on Trust."
        description="At Beri Home Improvement, we believe a home is more than just four walls and a roof. It is where life happens, memories are made, families grow, and dreams take shape. That's why we believe every home deserves care, attention, and improvement that makes a real difference."
        image={img("installers")}
        crumbs={[{ label: "About Us" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/quote">Get a free quote</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-background/80 backdrop-blur">
            <Link to="/inspiration">
              See our work <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageHero>

      {/* Our Story & Approach */}
      <section className="section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our Approach</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Built around one simple promise
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Beri Home Improvement is built around one simple promise: to help customers create better spaces while
                delivering a service they can feel confident about.
              </p>
              <p>
                We understand that choosing a home improvement company is a big decision. You want quality workmanship,
                honest communication, reliable service, and value for your money. Most importantly, you want people who respect
                your home and take your needs seriously. That's exactly the standard we want BERI to stand for.
              </p>
              <div className="rounded-r-md border-l-4 border-primary bg-secondary/50 p-4 font-medium text-foreground">
                Our approach is simple: listen to your needs, understand your vision, and work towards delivering results you
                can be proud of.
              </div>
              <p>
                We believe in treating every customer with respect, paying attention to the details, and putting quality and
                customer satisfaction at the heart of everything we do.
              </p>
              <p>
                We are not here simply to complete a job. We want to build relationships, earn trust, and give every customer a
                reason to recommend us with confidence.
              </p>
              <p>
                Whether you're looking to refresh your space, improve your property, or bring a long-awaited home project to
                life, BERI Home Improvement is here to help you take that next step.
              </p>
            </div>

            <div className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm font-semibold text-foreground sm:text-base">
              Your home matters. Your vision matters. And so does the experience you have along the way.
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild>
                <Link to="/quote">Start your project</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Talk to our team</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <img
              src={img("traditionalHome")}
              alt="Period home with newly improved windows and doors"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-card"
            />
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-foreground">Care In Every Detail</h3>
                  <p className="text-sm text-muted-foreground">From initial consultation through to final clean-up</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose BERI Home Improvement */}
      <section className="section-y bg-secondary/60">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose BERI Home Improvement?"
            description="We believe in treating every customer with respect, paying attention to details, and putting quality at the heart of everything we do."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {WHY_CHOOSE_US.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.05}
                className="flex flex-col justify-between rounded-lg border bg-background p-6 shadow-card transition-transform hover:-translate-y-1"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-primary">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <ProcessSteps />

      {/* Our Promise to You & Standards */}
      <section className="section-y bg-ink text-ink-foreground">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow eyebrow-light">Our Promise to You</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              BERI Home Improvement – Your Home, Our Commitment.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p>We know trust isn't something you ask for; it's something you earn.</p>
              <p>
                At BERI Home Improvement, our goal is to earn yours through the way we communicate, the care we show, and the
                standards we bring to every project.
              </p>
              <p className="font-semibold text-ink-foreground">
                We're looking forward to helping you. Let's make your home improvement dreams a reality.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="outlineLight">
                <Link to="/accreditations">
                  Our accreditations <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-deep">
                <Link to="/quote">Get your free quote</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src={img("afterHome")}
              alt="Finished home exterior transformation by BERI Home Improvement"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's make your home improvement dreams a reality"
        description="Book a free, no-obligation consultation with our friendly specialists today."
      />
    </>
  );
}
