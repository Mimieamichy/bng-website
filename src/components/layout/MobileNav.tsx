import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CATEGORIES, getCategoryGroups } from "@/data/products";
import { SITE } from "@/data/site";
import { img } from "@/lib/images";
import { SECONDARY_NAV } from "./nav";

export function MobileNav({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="flex w-[88vw] max-w-sm flex-col gap-0 overflow-y-auto p-0">
        <SheetHeader className="border-b px-5 py-4 text-left">
          <SheetTitle className="font-display text-base">Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex-1 px-5 py-2" aria-label="Mobile">
          <Accordion type="single" collapsible>
            {CATEGORIES.map((c) => {
              const groups = getCategoryGroups(c.slug);
              return (
                <AccordionItem key={c.slug} value={c.slug}>
                  <AccordionTrigger className="font-display text-base font-bold hover:no-underline">{c.name}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pb-2 pt-1">
                      <div>
                        <Link
                          to="/products/$category"
                          params={{ category: c.slug }}
                          onClick={close}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        >
                          View all {c.name.toLowerCase()} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      {groups.map((group) => (
                        <div key={group.id} className="space-y-2">
                          <div className="flex items-center gap-1.5 border-b pb-1">
                            <p className="text-[0.68rem] font-bold uppercase tracking-wider text-primary">
                              {group.name}
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {group.products.map((p) => (
                              <Link
                                key={p.slug}
                                to="/products/$category/$product"
                                params={{ category: c.slug, product: p.slug }}
                                onClick={close}
                                className="group flex flex-col items-center rounded-md border bg-card p-1.5 text-center transition-colors hover:border-primary/60"
                              >
                                <div className="aspect-[4/3] w-full overflow-hidden rounded bg-muted">
                                  <img
                                    src={img(p.image)}
                                    alt={p.shortName || p.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                </div>
                                <span className="mt-1.5 block w-full truncate text-[0.75rem] font-bold text-foreground group-hover:text-primary">
                                  {p.shortName || p.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
          <ul className="mt-2 space-y-0.5">
            <li>
              <Link to="/" onClick={close} className="block py-2.5 font-display font-semibold">
                Home
              </Link>
            </li>
            {SECONDARY_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={close} className="block py-2.5 font-display font-semibold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 border-t p-5">
          <Button asChild size="lg" className="w-full">
            <Link to="/quote" onClick={close}>
              Get a free quote
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full">
            <a href={SITE.phoneHref}>
              <Phone /> {SITE.phone}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
