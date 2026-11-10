import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Cookie, ExternalLink, Mail, MapPin, Phone, Settings, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { openCookiePreferences } from "@/components/layout/CookieConsent";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: seo({
      title: "Cookie Policy | BERI Home Improvement",
      description: "Learn how BERI Home Improvement uses cookies and similar technologies, and how you can manage your preferences.",
    }),
  }),
  component: CookiesPage,
});

export function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Cookie Policy"
        description="BERI Home Improvement — A trading name of Beri Nyuy Group Limited"
        crumbs={[{ label: "Cookie Policy" }]}
        size="sm"
      >
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={openCookiePreferences}
            className="gap-2"
          >
            <Settings className="h-4 w-4" />
            Manage cookie preferences
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/privacy">View Privacy Policy</Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container-site max-w-3xl space-y-12">
          {/* 1. Introduction */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">1. Introduction</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                At BERI Home Improvement, a trading name of Beri Nyuy Group Limited, we respect your privacy and are committed
                to providing a safe and transparent browsing experience.
              </p>
              <p>
                This Cookie Policy explains how our website uses cookies and similar technologies, why we use them, and how you
                can manage your preferences.
              </p>
              <p>
                By visiting our website, you may encounter cookies or similar technologies that help our website function,
                improve its performance, and enhance your experience.
              </p>
              <p>
                We are committed to handling cookie information responsibly and in accordance with applicable UK privacy and data
                protection laws, including the Privacy and Electronic Communications Regulations (PECR) and the UK General Data
                Protection Regulation (UK GDPR), where applicable.
              </p>
            </div>
          </div>

          {/* 2. What Are Cookies? */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">2. What Are Cookies?</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Cookies are small text files that websites place on your computer, smartphone, or other device when you visit them.
              </p>
              <p>
                They help websites recognise your device, remember certain preferences, and understand how visitors interact with
                the website.
              </p>
              <p>
                Some cookies are temporary and are deleted when you close your browser. Others remain on your device for a longer
                period or until you delete them.
              </p>
            </div>
          </div>

          {/* 3. Why We Use Cookies */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">3. Why We Use Cookies</h2>
            <p className="mt-4 text-muted-foreground">
              Depending on the features available on our website, we may use cookies for the following purposes:
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold">Strictly Necessary Cookies</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  These cookies are essential for the website to operate properly. They may support website security,
                  navigation, basic functionality, and the operation of services you request.
                </p>
                <p className="mt-2 text-xs font-semibold text-primary">
                  These cookies do not require consent where they meet the legal exemption for strictly necessary technologies.
                </p>
              </div>

              <div className="rounded-lg border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <Cookie className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold">Functional Cookies</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  These cookies may remember preferences or settings to make your browsing experience more convenient.
                </p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground">
                  Where required by law, we will ask for your consent before using them.
                </p>
              </div>

              <div className="rounded-lg border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold">Analytics and Performance Cookies</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  If enabled, these cookies help us understand how visitors use our website, which pages are visited, and how we
                  can improve our website experience.
                </p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground">
                  We will only use analytics cookies where the necessary consent or applicable legal exemption has been
                  established.
                </p>
              </div>

              <div className="rounded-lg border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-bold">Marketing and Advertising Cookies</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  If introduced, these cookies may help measure advertising performance or support relevant marketing activities.
                </p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground">
                  We will obtain the required consent before using these technologies.
                </p>
              </div>
            </div>
          </div>

          {/* 4. First-Party and Third-Party Cookies */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">4. First-Party and Third-Party Cookies</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>First-party cookies are placed directly by our website.</p>
              <p>
                Third-party cookies may be placed by external service providers whose features or services are integrated into
                our website.
              </p>
              <p>
                Depending on the services we use, these providers may include website analytics, embedded content, social media,
                or other website functionality providers.
              </p>
              <p>
                Where third-party technologies are used, we will provide appropriate information about them and obtain consent
                where required.
              </p>
            </div>
          </div>

          {/* 5. How We Obtain Your Consent */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">5. How We Obtain Your Consent</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Where cookies are not strictly necessary, we will request your permission before placing them on your device,
                unless a specific legal exemption applies.
              </p>
              <p>Our cookie preference system allows you to:</p>
              <ul className="space-y-2 pl-4">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Accept all cookies.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Reject all non-essential cookies.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Choose which categories of optional cookies you allow.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Change or withdraw your preferences at any time.</span>
                </li>
              </ul>
              <p>
                You do not have to accept non-essential cookies to browse our website or enquire about our home improvement
                services.
              </p>
              <p>
                Continuing to browse our website does not, by itself, mean that you have consented to non-essential cookies.
              </p>
            </div>
          </div>

          {/* 6. How to Manage or Delete Cookies */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">6. How to Manage or Delete Cookies</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                You can manage your cookie preferences directly on our website at any time:
              </p>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={openCookiePreferences}
                  className="gap-2"
                >
                  <Settings className="h-4 w-4" /> Open cookie settings
                </Button>
              </div>
              <p>
                You can also manage or delete cookies through your internet browser settings (such as Chrome, Safari, Edge, or
                Firefox).
              </p>
              <p>
                Please be aware that disabling certain essential cookies may affect some website features or functionality.
              </p>
            </div>
          </div>

          {/* 7. How Long Do Cookies Remain on Your Device? */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">7. How Long Do Cookies Remain on Your Device?</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>Cookies may be either:</p>
              <div className="space-y-3">
                <p>
                  <strong className="text-foreground">Session Cookies:</strong> These are temporary cookies that are generally
                  deleted when you close your browser.
                </p>
                <p>
                  <strong className="text-foreground">Persistent Cookies:</strong> These remain on your device for a specified
                  period or until you manually delete them.
                </p>
              </div>
              <p>
                The duration of individual cookies depends on their purpose and the provider responsible for setting them. We aim
                to use cookies only for as long as reasonably necessary.
              </p>
            </div>
          </div>

          {/* 8. Your Privacy and Personal Information */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">8. Your Privacy and Personal Information</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Some cookies and similar technologies may collect information that relates to an identifiable individual or
                device.
              </p>
              <p>
                Where this happens, the information will also be handled in accordance with applicable data protection legislation.
              </p>
              <p>
                For more information about how we collect, use, store, and protect personal information, please read our{" "}
                <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4 hover:text-primary-deep">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* 9. Changes to This Cookie Policy */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">9. Changes to This Cookie Policy</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our website, the technologies we use, or
                applicable legal requirements.
              </p>
              <p>Any updates will be published on this page with a revised effective date.</p>
              <p>We encourage visitors to review this policy periodically.</p>
            </div>
          </div>

          {/* 10. Contact Us */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">10. Contact Us</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                If you have any questions about this Cookie Policy or how we use cookies and similar technologies, please contact
                us:
              </p>
              <div className="rounded-lg border bg-secondary/30 p-6 space-y-3">
                <p className="font-bold text-foreground text-base">Beri Nyuy Group Limited</p>
                <p className="text-sm font-semibold text-primary">Trading as: BERI Home Improvement</p>
                <div className="space-y-2 pt-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary shrink-0" />
                    <span>Email: </span>
                    <a href={`mailto:${SITE.email}`} className="font-medium text-foreground hover:text-primary underline">
                      {SITE.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary shrink-0" />
                    <span>Telephone: </span>
                    <a href={SITE.phoneHref} className="font-medium text-foreground hover:text-primary underline">
                      {SITE.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Registered office: {SITE.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ExternalLink className="h-4 w-4 text-primary shrink-0" />
                    <span>Website: </span>
                    <a href={SITE.website} target="_blank" rel="noreferrer" className="font-medium text-foreground hover:text-primary underline">
                      {SITE.website}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-sm">
                  For further information about your data protection rights, you can also visit the Information Commissioner's
                  Office:{" "}
                  <a
                    href="https://ico.org.uk"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4 hover:text-primary-deep"
                  >
                    Information Commissioner's Office (ICO) <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </p>
              </div>

              <div className="rounded-md bg-primary/10 p-4 border border-primary/20 text-foreground font-semibold text-sm">
                At BERI Home Improvement, your trust matters to us. We are committed to respecting your privacy every step of the
                way.
              </div>
            </div>
          </div>

          <div className="border-t pt-6 text-xs text-muted-foreground">
            Effective Date: November 2026. BERI Home Improvement. All rights reserved.
          </div>
        </div>
      </section>
    </>
  );
}
