import { createFileRoute } from "@tanstack/react-router";
import { Clock, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { QuoteWizard } from "@/components/forms/QuoteWizard";
import { Breadcrumbs } from "@/components/sections/primitives";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

type QuoteSearch = { product?: string | undefined; category?: string | undefined };

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): QuoteSearch => {
    const product = search["product"];
    const category = search["category"];
    return {
      product: typeof product === "string" ? product.slice(0, 80) : undefined,
      category: typeof category === "string" ? category.slice(0, 80) : undefined,
    };
  },
  head: () => ({
    meta: seo({
      title: "Get a Free Quote",
      description: "Request a free, no-obligation quote for windows, doors, conservatories, garage doors or roofline in seven quick steps.",
    }),
  }),
  component: QuotePage,
});

function QuotePage() {
  const { product, category } = Route.useSearch();
  return (
    <div className="bg-secondary">
      <div className="container-site py-10 lg:py-14">
        <Breadcrumbs items={[{ label: "Get a quote" }]} />
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Free & no obligation</p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Get your free quote</h1>
            <p className="mt-3 text-lg text-muted-foreground">Answer a few quick questions and a design consultant will be in touch to arrange your free home survey.</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" /> Takes 2 minutes
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> Your data is safe
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" /> No pressure selling
            </li>
          </ul>
        </div>
        <div className="mt-10">
          <QuoteWizard initialProduct={product} initialCategory={category} />
        </div>
        <p className="mt-10 flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4 text-primary" /> Prefer to talk? Call us on{" "}
          <a href={SITE.phoneHref} className="font-semibold text-foreground hover:text-primary">
            {SITE.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
