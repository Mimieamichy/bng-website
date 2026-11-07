import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { SITE } from "@/data/site";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { Logo } from "./Logo";

const SOCIAL_ICONS = { Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube } as const;

const SUPPORT_LINKS = [
  { label: "Support centre", to: "/support" },
  { label: "Product care", to: "/support/product-care" },
  { label: "Guarantees", to: "/guarantees" },
  { label: "Finance", to: "/finance" },
  { label: "Request a brochure", to: "/brochure" },
  { label: "Get a quote", to: "/quote" },
] as const;

const COMPANY_LINKS = [
  { label: "About us", to: "/about" },
  { label: "Accreditations", to: "/accreditations" },
  { label: "Our locations", to: "/locations" },
  { label: "Careers", to: "/careers" },
  { label: "Inspiration", to: "/inspiration" },
  { label: "Customer reviews", to: "/reviews" },
  { label: "Guides & blog", to: "/blog" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy policy", to: "/privacy" },
  { label: "Cookie policy", to: "/cookies" },
  { label: "Terms & conditions", to: "/terms" },
  { label: "Sitemap", to: "/sitemap" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="border-b border-ink-border">
        <div className="container-site grid gap-8 py-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow eyebrow-light">Stay inspired</p>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Ideas, guides and offers for your home</h2>
            <p className="mt-2 text-sm text-ink-muted">One thoughtful email a month. Unsubscribe any time.</p>
          </div>
          <NewsletterForm tone="dark" />
        </div>
      </div>

      <div className="container-site grid grid-cols-2 gap-8 py-14 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-2 lg:col-span-3">
          <Logo tile className="h-20 lg:h-24" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">{SITE.description}</p>
        </div>

        <FooterColumn title="Products" className="col-span-1 lg:col-span-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link to="/products/$category" params={{ category: c.slug }} className="hover:text-ink-foreground">
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/visualiser" className="hover:text-ink-foreground">
              Product visualiser
            </Link>
          </li>
        </FooterColumn>

        <FooterColumn title="Customer support" className="col-span-1 lg:col-span-2">
          {SUPPORT_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-ink-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Company" className="col-span-1 lg:col-span-2">
          {COMPANY_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-ink-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact" className="col-span-1 lg:col-span-3">
          <li>
            <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-primary-bright">
              <Phone className="h-4 w-4 shrink-0 text-primary-bright" /> {SITE.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 break-all hover:text-primary-bright">
              <Mail className="h-4 w-4 shrink-0 text-primary-bright" /> {SITE.email}
            </a>
          </li>
          <li className="flex items-start gap-2 text-ink-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-bright" /> {SITE.address}
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-ink-border">
        <div className="container-site flex flex-col gap-5 py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 sm:flex sm:flex-wrap">
            {LEGAL_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-ink-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex gap-2">
            {SITE.social.map((s) => {
              const Icon = SOCIAL_ICONS[s.label as keyof typeof SOCIAL_ICONS];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-border text-ink-foreground transition-colors hover:border-primary-bright hover:bg-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em]">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">{children}</ul>
    </div>
  );
}
