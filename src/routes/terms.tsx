import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, ExternalLink, FileDown, FileText, Mail, MapPin, Maximize2, Phone, ShieldCheck } from "lucide-react";
import { openTermsModal } from "@/components/layout/TermsModal";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: seo({
      title: "Terms & Conditions | BERI Home Improvement",
      description: "Terms and conditions explaining the basis on which BERI Home Improvement provides services and the rules governing use of our website.",
    }),
  }),
  component: TermsPage,
});

export function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="BERI Home Improvement — A trading name of Beri Nyuy Group Limited"
        crumbs={[{ label: "Terms & Conditions" }]}
        size="sm"
      >
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={openTermsModal}
            className="flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" /> Open Terms Document (Modal)
          </Button>
          <Button asChild variant="outline" size="sm">
            <a
              href="/BERI_Home_Improvement_Terms_and_Conditions.pdf"
              download="BERI_Home_Improvement_Terms_and_Conditions.pdf"
              className="flex items-center gap-1.5"
            >
              <FileDown className="h-4 w-4" /> Download PDF
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/contact">Contact us</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/privacy">Privacy Policy</Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container-site max-w-3xl space-y-12">
          {/* Official PDF Document Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-foreground">Official Terms & Conditions Document</p>
                <p className="text-xs text-muted-foreground">View the official signed document in our modal viewer or download a copy.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" size="sm" onClick={openTermsModal} className="cursor-pointer">
                <Maximize2 className="mr-1.5 h-3.5 w-3.5" /> View in Modal
              </Button>
              <Button asChild variant="outline" size="sm">
                <a
                  href="/BERI_Home_Improvement_Terms_and_Conditions.pdf"
                  download="BERI_Home_Improvement_Terms_and_Conditions.pdf"
                >
                  <FileDown className="mr-1.5 h-3.5 w-3.5" /> Download
                </a>
              </Button>
            </div>
          </div>

          {/* Embedded Document Preview */}
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-2.5 text-xs">
              <span className="font-medium text-muted-foreground">Document Preview: BERI Home Improvement Terms & Conditions</span>
              <button
                type="button"
                onClick={openTermsModal}
                className="cursor-pointer font-semibold text-primary hover:underline"
              >
                Expand in Full Modal →
              </button>
            </div>
            <div className="h-[650px] w-full bg-muted/20">
              <object
                data="/BERI_Home_Improvement_Terms_and_Conditions.pdf#toolbar=1"
                type="application/pdf"
                className="h-full w-full border-0"
              >
                <iframe
                  src="/BERI_Home_Improvement_Terms_and_Conditions.pdf#toolbar=1"
                  title="Terms & Conditions Document"
                  className="h-full w-full border-0"
                />
              </object>
            </div>
          </div>

          {/* Effective Date Badge */}
          <div className="flex items-center justify-between border-b pb-4 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Effective Date: 30 November 2026</span>
            <span>Governed by English Law</span>
          </div>

          {/* 1. Introduction */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">1. Introduction</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>Welcome to BERI Home Improvement.</p>
              <p>
                These Terms & Conditions explain the basis on which we provide our home improvement services and the rules
                governing the use of our website.
              </p>
              <p>
                BERI Home Improvement is a trading name of <strong className="text-foreground">Beri Nyuy Group Limited</strong>,
                a company registered in England and Wales.
              </p>
              <p>
                By using our website, contacting us, requesting a quotation or entering into a service agreement with us, you
                acknowledge that the relevant terms apply to your interaction with our business.
              </p>
              <p>
                We believe in honest communication, fair treatment, quality service and building lasting relationships with our
                customers.
              </p>
            </div>
          </div>

          {/* 2. Our Business Details */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">2. Our Business Details</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <div className="rounded-lg border bg-card p-5 text-sm space-y-2">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <span className="font-semibold text-foreground">Legal company name:</span> Beri Nyuy Group Limited
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Trading name:</span> BERI Home Improvement
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Company registration:</span> Registered in England and Wales (Company No. 16624345)
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Telephone:</span>{" "}
                    <a href={SITE.phoneHref} className="text-primary hover:underline font-medium">
                      {SITE.phone}
                    </a>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Email:</span>{" "}
                    <a href={`mailto:${SITE.email}`} className="text-primary hover:underline font-medium">
                      {SITE.email}
                    </a>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Website:</span>{" "}
                    <a href={SITE.website} target="_blank" rel="noreferrer" className="text-primary hover:underline font-medium">
                      {SITE.website}
                    </a>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-semibold text-foreground">Registered office:</span> {SITE.address}
                  </div>
                </div>
              </div>
              <p>
                In these Terms & Conditions, references to "BERI Home Improvement", "BERI", "we", "us" or "our" refer to Beri
                Nyuy Group Limited trading as BERI Home Improvement.
              </p>
              <p>
                References to "you", "your" or "customer" refer to anyone using our website or purchasing our services.
              </p>
            </div>
          </div>

          {/* 3. Our Services */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">3. Our Services</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>BERI Home Improvement provides home improvement and property-related services.</p>
              <p>
                The specific services available will be described on our website, in our quotations or in individual customer
                agreements.
              </p>
              <p>
                Every project is different. The exact work we agree to carry out will depend on the customer's requirements, the
                property, the agreed specifications and the terms of the individual quotation.
              </p>
              <p>
                We reserve the right to decline enquiries or projects that fall outside our services, capabilities or reasonable
                business requirements.
              </p>
            </div>
          </div>

          {/* 4. Quotations and Estimates */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">4. Quotations and Estimates</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We aim to provide clear and transparent quotations based on the information available at the time.</p>
              <p>Unless otherwise stated in writing:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "Quotations will describe the proposed work and its associated costs.",
                  "Any assumptions, exclusions or limitations will be identified where reasonably possible.",
                  "Additional work not included in the original quotation may incur additional charges.",
                  "Quotations are subject to the scope and specifications agreed with the customer.",
                  "A quotation is not a confirmed booking until accepted in writing and any agreed booking requirements have been met.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>Where a quotation has an expiry date, this will be clearly stated.</p>
              <p>
                We reserve the right to review a quotation if there are significant changes to the project requirements,
                material costs or site conditions before the agreement is finalised.
              </p>
            </div>
          </div>

          {/* 5. Booking and Acceptance of Work */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">5. Booking and Acceptance of Work</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>A project will be considered confirmed when:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "The customer has accepted the quotation or proposal.",
                  "The agreed scope of work has been confirmed.",
                  "Any required deposit or initial payment has been agreed.",
                  "The necessary arrangements for the project have been made.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                We recommend that all project details, including agreed services, prices, materials and estimated completion
                dates, are confirmed in writing.
              </p>
            </div>
          </div>

          {/* 6. Prices and Payments */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">6. Prices and Payments</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>All prices and payment arrangements will be communicated to the customer before work begins.</p>
              <p>
                Depending on the nature and size of the project, payment arrangements may include an initial deposit, staged
                payments or a final payment upon completion.
              </p>
              <p>Where applicable, the quotation or individual customer agreement will explain:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "The total agreed price.",
                  "Any deposit required.",
                  "Payment stages and due dates.",
                  "Accepted payment methods.",
                  "Any agreed additional charges.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>Customers are responsible for making payments in accordance with the agreed payment schedule.</p>
              <p>We will communicate any changes to agreed costs before carrying out additional chargeable work.</p>
              <p>Nothing in these terms affects your statutory rights concerning payments, refunds or services.</p>
            </div>
          </div>

          {/* 7. Deposits and Advance Payments */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">7. Deposits and Advance Payments</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Where a deposit or advance payment is required, the amount and purpose will be communicated before the customer
                makes payment.
              </p>
              <p>
                Deposits may be used towards agreed project costs, materials, preparation or the allocation of resources.
              </p>
              <p>
                Any refund or deduction following cancellation will be handled in accordance with the individual agreement and
                applicable consumer protection laws.
              </p>
              <p>We will not automatically treat every deposit as non-refundable.</p>
            </div>
          </div>

          {/* 8. Changes to the Agreed Work */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">8. Changes to the Agreed Work</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We understand that customers may wish to make changes as a project develops.</p>
              <p>Any requested changes to the original scope of work should be discussed and agreed in writing.</p>
              <p>Changes may affect:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "The overall project price.",
                  "The materials required.",
                  "The project schedule.",
                  "The estimated completion date.",
                  "The nature and extent of the work.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                We will explain any additional costs or changes to the timetable before proceeding with the revised work.
              </p>
              <p>
                We will not knowingly proceed with chargeable additional work without communicating the relevant changes to the
                customer.
              </p>
            </div>
          </div>

          {/* 9. Customer Responsibilities */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">9. Customer Responsibilities</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>To help projects run smoothly, customers are expected to:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "Provide accurate information about the property and requested work.",
                  "Ensure reasonable access to the property at agreed times.",
                  "Make relevant arrangements for access to electricity, water or other facilities where required and agreed.",
                  "Inform us of known hazards, property restrictions or relevant existing defects.",
                  "Secure pets and take reasonable steps to protect children and other occupants during work.",
                  "Make agreed payments on time.",
                  "Communicate any concerns or requested changes promptly.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                Customers should remove or protect personal belongings from work areas unless alternative arrangements have
                been agreed.
              </p>
            </div>
          </div>

          {/* 10. Materials and Products */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">10. Materials and Products</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Materials and products used for a project will be agreed as part of the quotation or individual project
                specification.
              </p>
              <p>
                Where suitable alternatives become necessary because of availability, supply issues or other circumstances, we
                will discuss the proposed replacement with the customer before proceeding.
              </p>
              <p>We aim to use appropriate materials and products suitable for the agreed work.</p>
              <p>
                Any manufacturer warranties or product guarantees will be subject to the relevant manufacturer's terms.
              </p>
              <p>
                Nothing in this section removes any statutory rights the customer may have in relation to goods supplied.
              </p>
            </div>
          </div>

          {/* 11. Project Timelines and Delays */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">11. Project Timelines and Delays</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We aim to complete work within the estimated timescales agreed with our customers.</p>
              <p>However, certain circumstances may affect project schedules, including:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "Adverse weather conditions.",
                  "Delays in material or product deliveries.",
                  "Unexpected structural or property-related issues.",
                  "Additional work requested by the customer.",
                  "Restricted access to the property.",
                  "Circumstances outside our reasonable control.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                Where a delay occurs, we will aim to communicate the situation and discuss any necessary changes to the project
                schedule.
              </p>
              <p>
                Any agreed completion dates will be treated in accordance with the individual customer agreement and applicable
                law.
              </p>
            </div>
          </div>

          {/* 12. Workmanship and Quality */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">12. Workmanship and Quality</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We are committed to providing a professional and customer-focused service.</p>
              <p>
                All services will be carried out with reasonable care and skill, in accordance with applicable legal requirements
                and the agreed project specifications.
              </p>
              <p>
                If you have concerns about work carried out by BERI Home Improvement, please contact us as soon as reasonably
                possible so that we can investigate and discuss an appropriate resolution.
              </p>
              <p>Nothing in these terms limits or excludes your statutory consumer rights.</p>
            </div>
          </div>

          {/* 13. Cancellations and Cooling-Off Rights */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">13. Cancellations and Cooling-Off Rights</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We understand that circumstances can change.</p>
              <p>
                Where a customer wishes to cancel a confirmed project, they should notify us in writing using our official
                contact details.
              </p>
              <p>
                Depending on how and where the contract was agreed, customers may have statutory cancellation rights.
              </p>
              <p>
                For many service contracts entered into online, by telephone or away from our business premises, consumers have
                a 14-day cooling-off period under applicable consumer legislation.
              </p>
              <p>The cancellation period generally begins the day after the contract is entered into.</p>
              <p>
                If a customer requests that work begins during the cooling-off period, we will obtain any required express
                request and acknowledgement in accordance with the law.
              </p>
              <p>
                If the customer cancels after work has started during this period, they may be required to pay a proportionate
                amount for services already provided where legally permitted.
              </p>
              <p>Where the law provides a right to cancel, nothing in these terms removes or restricts that right.</p>
              <p>
                Further cancellation information and any applicable cancellation forms will be provided where legally required.
              </p>
            </div>
          </div>

          {/* 14. Health, Safety and Property Access */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">14. Health, Safety and Property Access</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>The safety of customers, occupants, workers and other individuals is important to us.</p>
              <p>
                Customers must provide reasonable access to the agreed work areas and inform us of any known hazards or
                restrictions that could affect the project.
              </p>
              <p>We reserve the right to pause work where conditions present a genuine health or safety concern.</p>
              <p>Where this happens, we will communicate the issue and discuss appropriate next steps.</p>
            </div>
          </div>

          {/* 15. Complaints and Customer Support */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">15. Complaints and Customer Support</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>At BERI Home Improvement, customer satisfaction matters to us.</p>
              <p>If you are unhappy with any aspect of our service, we encourage you to contact us directly.</p>
              <p>When raising a complaint, please provide:</p>
              <ul className="space-y-2 pl-4">
                {[
                  "Your name and contact details.",
                  "Your project or quotation reference, where available.",
                  "A description of the issue.",
                  "Any relevant photographs or supporting information.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                We will acknowledge and review complaints and aim to resolve concerns fairly, professionally and within a
                reasonable timeframe.
              </p>
              <p>We believe that good communication is the foundation of good customer relationships.</p>
            </div>
          </div>

          {/* 16. Liability and Legal Responsibilities */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">16. Liability and Legal Responsibilities</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We will carry out our services with reasonable care and skill and in accordance with applicable law.</p>
              <p>Nothing in these Terms & Conditions excludes or limits liability where doing so would be unlawful.</p>
              <p>
                In particular, nothing excludes or limits liability for death or personal injury caused by negligence, fraud or
                fraudulent misrepresentation, or any other liability that cannot legally be excluded or limited.
              </p>
              <p>
                We are not responsible for losses caused by circumstances outside our reasonable control, except where
                applicable law provides otherwise.
              </p>
              <p>
                Any limitations of liability must be interpreted consistently with applicable consumer protection legislation.
              </p>
            </div>
          </div>

          {/* 17. Website Use */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">17. Website Use</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We aim to ensure that the information on our website is accurate and up to date.</p>
              <p>
                However, website content is provided for general information purposes and may occasionally be updated, changed
                or corrected.
              </p>
              <p>
                Photographs, examples and descriptions of previous or potential home improvement projects are illustrative
                unless expressly included in an agreed customer specification.
              </p>
              <p>
                You must not misuse our website, attempt to gain unauthorised access to its systems or use its content for
                unlawful purposes.
              </p>
            </div>
          </div>

          {/* 18. Intellectual Property */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">18. Intellectual Property</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Unless otherwise stated, the text, branding, logos, images, designs and other materials displayed on the BERI
                Home Improvement website belong to or are used with permission by Beri Nyuy Group Limited.
              </p>
              <p>
                You may not reproduce, distribute, modify or commercially use our website content without prior written
                permission, except where permitted by law.
              </p>
            </div>
          </div>

          {/* 19. Photography and Project Images */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">19. Photography and Project Images</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We may wish to photograph completed projects for our portfolio, website or promotional materials.</p>
              <p>
                We will seek appropriate permission before using identifiable customer property images for marketing purposes.
              </p>
              <p>We will respect customer privacy and any reasonable restrictions agreed with the customer.</p>
            </div>
          </div>

          {/* 20. Privacy and Data Protection */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">20. Privacy and Data Protection</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>We respect the privacy of our customers and website visitors.</p>
              <p>
                Any personal information collected through our website or during the provision of our services will be handled
                in accordance with applicable data protection legislation.
              </p>
              <p>
                For further details, please read our{" "}
                <Link to="/privacy" className="font-semibold text-primary underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to="/cookies" className="font-semibold text-primary underline">
                  Cookie Policy
                </Link>
                , available on our website.
              </p>
            </div>
          </div>

          {/* 21. Third-Party Services */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">21. Third-Party Services</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We may occasionally work with external suppliers, manufacturers, contractors or service providers to support the
                delivery of our services.
              </p>
              <p>
                Where third parties are involved in a project, relevant arrangements and responsibilities will be communicated to
                the customer as appropriate.
              </p>
            </div>
          </div>

          {/* 22. Governing Law */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">22. Governing Law</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>These Terms & Conditions are governed by the laws of England and Wales, where applicable.</p>
              <p>
                Any disputes will be handled by the courts with appropriate jurisdiction, subject to applicable consumer rights
                and protections.
              </p>
              <p>
                Customers resident in other parts of the United Kingdom may also have rights under the laws applicable to their
                location.
              </p>
            </div>
          </div>

          {/* 23. Changes to These Terms */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">23. Changes to These Terms</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                We reserve the right to update these Terms & Conditions to reflect changes in our business, services or legal
                obligations.
              </p>
              <p>Updated terms will be published on our website with a revised effective date.</p>
              <p>
                Changes to website terms will not automatically alter an existing customer agreement. Any changes to an existing
                project agreement must be handled in accordance with that agreement and applicable law.
              </p>
            </div>
          </div>

          {/* 24. Contact Information */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-extrabold tracking-tight">24. Contact Information</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                If you have questions about these Terms & Conditions, our services or an existing project, please contact us:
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

              <div className="rounded-md bg-primary/10 p-4 border border-primary/20 text-foreground font-semibold text-sm">
                BERI Home Improvement – Better Homes. Better Living. Built on Trust.
                <p className="mt-1 font-normal text-muted-foreground text-xs">
                  Thank you for choosing BERI Home Improvement. We look forward to helping you make your home a place you love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

