export type FaqTopic = "Quotes & surveys" | "Installation" | "Products" | "Warranty & aftercare" | "Finance & payment";

export type SupportFaq = { id: string; topic: FaqTopic; q: string; a: string };

export const FAQ_TOPICS: FaqTopic[] = [
  "Quotes & surveys",
  "Installation",
  "Products",
  "Warranty & aftercare",
  "Finance & payment",
];

export const SUPPORT_FAQS: SupportFaq[] = [
  { id: "quote-free", topic: "Quotes & surveys", q: "Is my quote really free?", a: "Yes. Every quote and home survey is free and comes with no obligation to buy." },
  { id: "quote-time", topic: "Quotes & surveys", q: "How quickly will I receive my quote?", a: "Most online requests receive a call back within one working day to arrange a convenient survey time." },
  { id: "survey-length", topic: "Quotes & surveys", q: "How long does a home survey take?", a: "Typically 45 to 90 minutes depending on the size of the project." },
  { id: "measure-myself", topic: "Quotes & surveys", q: "Do I need to measure anything myself?", a: "No. Our surveyors take precise measurements. Rough sizes are helpful for an initial estimate but not required." },
  { id: "install-time", topic: "Installation", q: "How long does installation take?", a: "Windows and doors are usually fitted in one to three days. Roofline typically takes one to two days; your project manager will give you a schedule." },
  { id: "install-mess", topic: "Installation", q: "Will installation be messy?", a: "Our installers use dust sheets, clear away all waste and leave your home clean and tidy." },
  { id: "install-home", topic: "Installation", q: "Do I need to be home during installation?", a: "We ask that someone is present at the start and end of each day to agree details and sign off the work." },
  { id: "install-weather", topic: "Installation", q: "What happens if it rains on installation day?", a: "Windows and doors can usually be fitted in most weather; we may reschedule only in severe conditions for safety." },
  { id: "products-colours", topic: "Products", q: "Can I see colour samples?", a: "Yes. Use our online visualiser, request a brochure, or ask your consultant to bring samples to your home." },
  { id: "products-energy", topic: "Products", q: "How energy efficient are your windows?", a: "Our windows are available with energy ratings up to A++ depending on profile and glazing." },
  { id: "products-security", topic: "Products", q: "What security features come as standard?", a: "Multi-point locking, anti-snap cylinders on doors, internally beaded glazing and toughened or laminated glass where required." },
  { id: "products-planning", topic: "Products", q: "Do I need planning permission for replacement windows or doors?", a: "In most cases, replacing windows and doors falls under permitted development. If your property is listed or in a conservation area, our team will advise on compliance and guide any needed applications." },
  { id: "warranty-length", topic: "Warranty & aftercare", q: "What guarantee do I get?", a: "Products carry a written guarantee. Exact terms vary by product and will be confirmed in your quotation (demo content — confirm your guarantee terms)." },
  { id: "warranty-claim", topic: "Warranty & aftercare", q: "How do I make a guarantee claim?", a: "Use the Report an issue form on our Support page, or call our customer care team. Have your order number ready if possible." },
  { id: "warranty-service", topic: "Warranty & aftercare", q: "Can you service products you didn't install?", a: "In many cases yes. Request a service visit and tell us about the product and its age." },
  { id: "warranty-parts", topic: "Warranty & aftercare", q: "Can I order replacement parts?", a: "Yes — handles, keys, cylinders, hinges and seals can be ordered using the Replacement parts form." },
  { id: "finance-options", topic: "Finance & payment", q: "Do you offer finance?", a: "Flexible payment options may be available subject to status. Ask about finance when you request your quote." },
  { id: "finance-deposit", topic: "Finance & payment", q: "Do I need to pay a deposit?", a: "Payment terms are explained clearly in your written quotation before you commit to anything." },
  { id: "finance-methods", topic: "Finance & payment", q: "Which payment methods do you accept?", a: "Bank transfer and card payments are accepted. Your consultant will confirm the options available for your order." },
];
