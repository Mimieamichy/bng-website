import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CATEGORIES, getProductsByCategory } from "@/data/products";
import { SITE } from "@/data/site";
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
            {CATEGORIES.map((c) => (
              <AccordionItem key={c.slug} value={c.slug}>
                <AccordionTrigger className="font-display text-base font-bold hover:no-underline">{c.name}</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1 pb-2">
                    <li>
                      <Link
                        to="/products/$category"
                        params={{ category: c.slug }}
                        onClick={close}
                        className="block py-1.5 text-sm font-semibold text-primary"
                      >
                        View all {c.name.toLowerCase()}
                      </Link>
                    </li>
                    {getProductsByCategory(c.slug).map((p) => (
                      <li key={p.slug}>
                        <Link
                          to="/products/$category/$product"
                          params={{ category: c.slug, product: p.slug }}
                          onClick={close}
                          className="block py-1.5 text-sm text-foreground/80"
                        >
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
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
