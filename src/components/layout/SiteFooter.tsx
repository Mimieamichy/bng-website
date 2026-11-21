import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { SITE } from "@/data/site";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { openCookiePreferences } from "./CookieConsent";
import { openTermsModal } from "./TermsModal";
import { Logo } from "./Logo";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43c.25-.26.47-.55.65-.86V12a8.16 8.16 0 0 0 5.08 1.77V10.3a4.85 4.85 0 0 1-3.77-3.61h3.77V6.69z" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  TikTok: TikTokIcon,
};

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
  { label: "Careers", to: "/careers" },
  { label: "Inspiration", to: "/inspiration" },
  { label: "Guides & blog", to: "/blog" },
] as const;

const LEGAL_LINKS: Array<
  | { label: string; to: string; onClick?: never; href?: never }
  | { label: string; onClick: () => void; href: string; to?: never }
> = [
  { label: "Privacy policy", to: "/privacy" },
  { label: "Cookie policy", to: "/cookies" },
  { label: "Terms & conditions", onClick: openTermsModal, href: "/terms" },
  { label: "Sitemap", to: "/sitemap" },
];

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
          <li className="pt-2 text-xs text-ink-muted">
            Company Reg No: <span className="font-semibold text-ink-foreground">{SITE.companyNumber}</span>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-ink-border">
        <div className="container-site flex flex-col gap-5 py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <div>
            <p>
              © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
            </p>
            <p className="mt-1 text-[0.72rem] text-ink-muted/80">
              Registered in England & Wales · Company No. {SITE.companyNumber}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 sm:flex sm:flex-wrap sm:items-center">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                {"onClick" in l ? (
                  <button
                    type="button"
                    onClick={l.onClick}
                    className="cursor-pointer hover:text-ink-foreground"
                  >
                    {l.label}
                  </button>
                ) : (
                  <Link to={l.to} className="hover:text-ink-foreground">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openCookiePreferences}
                className="cursor-pointer hover:text-ink-foreground"
              >
                Cookie settings
              </button>
            </li>
          </ul>
          <ul className="flex gap-2">
            {SITE.social.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              if (!Icon) return null;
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
