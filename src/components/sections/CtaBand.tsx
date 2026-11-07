import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";

export function CtaBand({
  title = "Ready to transform your home?",
  description = "Book a free, no-obligation design consultation. We’ll measure up, talk through options and give you a clear written quote.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-site flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 text-primary-foreground/85">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="xl" variant="light">
            <Link to="/quote">Get a free quote</Link>
          </Button>
          <Button asChild size="xl" variant="outlineLight">
            <a href={SITE.phoneHref}>
              <Phone /> Call {SITE.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
