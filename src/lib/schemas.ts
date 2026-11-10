import { z } from "zod";

const phoneRe = /^[+()\-\s\d]{7,30}$/;

export const quoteSchema = z.object({
  productCategory: z.string().trim().min(1, "Choose a product category").max(80),
  productType: z.string().trim().min(1, "Choose a product type").max(120),
  quantity: z.coerce.number().int().min(1, "At least 1").max(100, "For more than 100, add details below"),
  style: z.string().trim().max(80).optional().default(""),
  colour: z.string().trim().max(80).optional().default(""),
  material: z.string().trim().max(80).optional().default(""),
  timeframe: z.string().trim().max(80).optional().default(""),
  firstName: z.string().trim().min(1, "Enter your first name").max(80),
  lastName: z.string().trim().min(1, "Enter your last name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().regex(phoneRe, "Enter a valid telephone number"),
  propertyType: z.string().trim().min(1, "Choose a property type").max(80),
  propertyAge: z.string().trim().max(80).optional().default(""),
  ownership: z.string().trim().max(80).optional().default(""),
  address: z.string().trim().min(3, "Enter your address").max(300),
  city: z.string().trim().min(1, "Enter your city").max(100),
  state: z.string().trim().min(1, "Enter your state").max(100),
  postcode: z.string().trim().min(2, "Enter your postcode").max(20),
  additionalInfo: z.string().trim().max(2000, "Keep this under 2000 characters").optional().default(""),
  configuration: z.record(z.string().max(120)).optional(),
  privacyConsent: z.literal(true, { errorMap: () => ({ message: "Please accept the privacy policy to continue" }) }),
  marketingConsent: z.boolean().optional().default(false),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

export const ENQUIRY_KINDS = [
  "contact",
  "brochure",
  "service_visit",
  "report_issue",
  "order_enquiry",
  "replacement_parts",
  "careers",
] as const;

export type EnquiryKind = (typeof ENQUIRY_KINDS)[number];

export const enquirySchema = z.object({
  kind: z.enum(ENQUIRY_KINDS),
  name: z.string().trim().min(1, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .default("")
    .refine((v) => v === "" || phoneRe.test(v), "Enter a valid telephone number"),
  address: z.string().trim().max(300).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().max(3000, "Keep this under 3000 characters").optional().default(""),
  details: z.record(z.string().max(300)).optional().default({}),
  privacyConsent: z.literal(true, { errorMap: () => ({ message: "Please accept the privacy policy to continue" }) }),
});

export type EnquiryInput = z.input<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(255),
});
