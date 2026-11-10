import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Lock, Mail, MapPin, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: seo({
      title: "Privacy Policy | BERI Home Improvement",
      description: "Learn how BERI Home Improvement collects, protects, and handles your personal information in accordance with UK data protection laws.",
    }),
  }),
  component: PrivacyPage,
});

export function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="BERI Home Improvement — A division of Beri Nyuy Group Limited"
        crumbs={[{ label: "Privacy Policy" }]}
        size="sm"
      >
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild variant="default" size="sm">
            <Link to="/contact">Contact us</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/cookies">Cookie Policy</Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container-site max-w-3xl space-y-12">
          {/* Introduction Box */}
          <div className="rounded-xl border bg-secondary/20 p-6 leading-relaxed text-muted-foreground space-y-3">
            <p className="text-base font-semibold text-foreground">
              At BERI Home Improvement, we respect your privacy and are committed to protecting your personal information.
            </p>
            <p>
              We understand that when you contact us, request a quotation, or arrange work on your property, you are trusting
              us with your personal details. We take that responsibility seriously.
            </p>
            <p>
              This Privacy Policy explains what information we collect, how we use it, how we protect it, and what rights you
              have over your personal information.
            </p>
          </div>

          {/* 1. Who We Are */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">1. Who We Are</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                BERI Home Improvement (a division of Beri Nyuy Group Limited) is responsible for the personal information
                collected through our website and in connection with our services.
              </p>
              <div className="rounded-lg border bg-card p-5 space-y-2 text-sm">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <span className="font-semibold text-foreground">Business name:</span> Beri Nyuy Group Limited
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Trading name:</span> BERI Home Improvement
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Telephone:</span>{" "}
                    <a href={SITE.phoneHref} className="text-primary hover:underline">
                      {SITE.phone}
                    </a>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Email:</span>{" "}
                    <a href={`mailto:${SITE.email}`} className="text-primary hover:underline">
                      {SITE.email}
                    </a>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-semibold text-foreground">Business address:</span> {SITE.address}
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-semibold text-foreground">Website:</span>{" "}
                    <a href={SITE.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                      {SITE.website}
                    </a>
                  </div>
                </div>
              </div>
              <p className="text-sm">
                For data protection purposes, BERI Home Improvement (a division of Beri Nyuy Group Limited) acts as the data
                controller.
              </p>
            </div>
          </div>

          {/* 2. What Information We Collect */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">2. What Information We Collect</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>When you visit our website, contact us, or enquire about our services, we may collect the following information:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "Your full name.",
                  "Your email address.",
                  "Your telephone number.",
                  "Your property address or project location.",
                  "Details about the home improvement services you require.",
                  "Photographs or other information you voluntarily provide about your project.",
                  "Information relating to quotations, bookings, payments, and services.",
                  "Communications you have with us.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                We may also collect certain technical information when you visit our website, including website usage data,
                depending on the cookies and technologies used.
              </p>
            </div>
          </div>

          {/* 3. How We Use Your Information */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">3. How We Use Your Information</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We collect and use your personal information for legitimate business purposes, including:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "Responding to enquiries and questions.",
                  "Preparing quotations and estimates.",
                  "Arranging consultations, appointments, and site visits.",
                  "Providing and managing our home improvement services.",
                  "Communicating with you about your project.",
                  "Processing payments and maintaining business records.",
                  "Handling complaints, queries, and customer support.",
                  "Meeting our legal, tax, and accounting obligations.",
                  "Improving our website and customer experience.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>We will only use your information for purposes that are lawful and relevant to our business.</p>
            </div>
          </div>

          {/* 4. Our Legal Reasons for Using Your Information */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">4. Our Legal Reasons for Using Your Information</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>Under UK data protection law, we must have a lawful basis for processing personal information.</p>
              <p>Depending on the circumstances, we may rely on:</p>
              <div className="grid gap-3 pt-2">
                <div className="rounded-lg border bg-card p-4">
                  <span className="font-bold text-foreground">Contract:</span> Where your information is needed to provide a
                  quotation, enter into an agreement, or deliver services you have requested.
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <span className="font-bold text-foreground">Legitimate interests:</span> Where we have a genuine business
                  reason to use your information, such as responding to general enquiries, managing customer relationships, and
                  protecting our business, provided your rights and interests do not override those reasons.
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <span className="font-bold text-foreground">Legal obligations:</span> Where we need to retain or provide
                  information to comply with applicable laws, including tax and accounting requirements.
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <span className="font-bold text-foreground">Consent:</span> Where you have given us permission for a
                  particular activity, such as receiving certain marketing communications or accepting non-essential cookies.
                </div>
              </div>
            </div>
          </div>

          {/* 5. How We Protect Your Information */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">5. How We Protect Your Information</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We take reasonable and appropriate steps to protect your personal information against unauthorised access, loss,
                misuse, alteration, or disclosure.
              </p>
              <p>
                We aim to ensure that personal information is only accessible to people who genuinely need it for legitimate
                business purposes.
              </p>
              <p>
                However, no method of transmitting or storing information electronically is completely secure, and we cannot
                guarantee absolute security.
              </p>
            </div>
          </div>

          {/* 6. Who We Share Your Information With */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">6. Who We Share Your Information With</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We do not sell your personal information to third parties.</p>
              <p>
                We may share relevant information with trusted service providers where necessary to operate our business and
                deliver our services. These may include:
              </p>
              <ul className="space-y-2 pl-4">
                {[
                  "Website hosting and maintenance providers.",
                  "Email and communication service providers.",
                  "Payment processing providers.",
                  "Accountants and professional advisers.",
                  "Contractors or suppliers involved in delivering your project, where necessary.",
                  "Government authorities or regulators where required by law.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                Where third parties process information on our behalf, we take appropriate steps to ensure that your information
                is handled securely and lawfully.
              </p>
            </div>
          </div>

          {/* 7. How Long We Keep Your Information */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">7. How Long We Keep Your Information</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We only keep personal information for as long as reasonably necessary for the purposes for which it was
                collected.
              </p>
              <p>
                The length of time will depend on the type of information, the nature of our relationship with you, our legal
                responsibilities, and any potential legal claims.
              </p>
              <p>
                When information is no longer required, we will take appropriate steps to securely delete or dispose of it.
              </p>
            </div>
          </div>

          {/* 8. Your Privacy Rights */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">8. Your Privacy Rights</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>Under applicable UK data protection laws, you have rights regarding your personal information:</p>
              <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
                {[
                  { title: "Right of access", desc: "You can ask us for a copy of the personal information we hold about you." },
                  { title: "Right to rectification", desc: "You can ask us to correct inaccurate or incomplete information." },
                  { title: "Right to erasure", desc: "You can ask us to delete your personal information in certain circumstances." },
                  { title: "Right to restriction", desc: "You can ask us to restrict how we use your information in certain circumstances." },
                  { title: "Right to data portability", desc: "You may request your information in a portable format where this right applies." },
                  { title: "Right to object", desc: "You can object to certain types of processing, including direct marketing." },
                  { title: "Right to withdraw consent", desc: "Where we rely on your consent, you can withdraw it at any time." },
                ].map((r) => (
                  <div key={r.title} className="rounded-lg border bg-card p-3.5">
                    <p className="font-bold text-foreground text-sm flex items-center gap-1.5">
                      <UserCheck className="h-4 w-4 text-primary" /> {r.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
                  </div>
                ))}
              </div>
              <p className="pt-2">
                To exercise any of these rights, please contact us using the details provided below.
              </p>
            </div>
          </div>

          {/* 9. Marketing Communications */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">9. Marketing Communications</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We may occasionally wish to inform customers about our services, offers, or business updates.</p>
              <p>
                We will only send electronic marketing communications where we have the necessary permission or another lawful
                route permitted under applicable marketing and privacy laws.
              </p>
              <p>
                You can unsubscribe from marketing communications at any time by using the unsubscribe option provided or
                contacting us directly.
              </p>
              <p>
                We will never make receiving marketing communications a condition of requesting a quotation or using our
                services.
              </p>
            </div>
          </div>

          {/* 10. Cookies and Website Tracking */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">10. Cookies and Website Tracking</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Our website may use cookies and similar technologies to improve functionality, understand website performance,
                and enhance your browsing experience.
              </p>
              <p>
                Some cookies are essential for the website to function properly. Other cookies, including certain analytics and
                advertising cookies, may require your consent.
              </p>
              <p>Where consent is required, we will ask for your permission before placing those cookies on your device.</p>
              <p>
                You can manage your cookie preferences through our website's cookie settings. Learn more in our{" "}
                <Link to="/cookies" className="font-semibold text-primary underline underline-offset-4 hover:text-primary-deep">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* 11. External Websites */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">11. External Websites</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>Our website may contain links to other websites or third-party services.</p>
              <p>
                Please be aware that we are not responsible for the privacy practices, security, or content of external
                websites.
              </p>
              <p>We encourage you to read their privacy policies before providing any personal information.</p>
            </div>
          </div>

          {/* 12. Changes to This Privacy Policy */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">12. Changes to This Privacy Policy</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our business, services, website, or
                applicable legal requirements.
              </p>
              <p>Any updates will be published on this page, together with the revised effective date.</p>
              <p>We encourage visitors and customers to review this page periodically.</p>
            </div>
          </div>

          {/* 13. Contact Us */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">13. Contact Us</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                If you have any questions about this Privacy Policy, how we handle your personal information, or wish to
                exercise your privacy rights, please contact us:
              </p>
              <div className="rounded-lg border bg-secondary/30 p-6 space-y-3">
                <p className="font-bold text-foreground text-base">BERI Home Improvement</p>
                <p className="text-sm text-muted-foreground">A division of Beri Nyuy Group Limited</p>
                <div className="space-y-2 pt-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary shrink-0" />
                    <span>Telephone: </span>
                    <a href={SITE.phoneHref} className="font-medium text-foreground hover:text-primary underline">
                      {SITE.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary shrink-0" />
                    <span>Email: </span>
                    <a href={`mailto:${SITE.email}`} className="font-medium text-foreground hover:text-primary underline">
                      {SITE.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Address: {SITE.address}</span>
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

              <div className="rounded-md bg-primary/10 p-4 border border-primary/20 text-foreground font-semibold text-sm">
                Your privacy matters to us. Thank you for trusting BERI Home Improvement.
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
