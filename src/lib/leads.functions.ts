import { createServerFn } from "@tanstack/react-start";
import { enquirySchema, newsletterSchema, quoteSchema } from "./schemas";
import { getPublicSupabase } from "./supabase-public.server";
import { sendEnquiryNotification, sendQuoteNotification } from "./email.server";

type Result = { ok: true; message?: string } | { ok: false; error: string };

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => quoteSchema.parse(input))
  .handler(async ({ data }): Promise<Result> => {
    let dbSuccess = false;
    try {
      const supabase = getPublicSupabase();
      const { error } = await supabase.from("quote_requests").insert({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        product_category: data.productCategory,
        product_type: data.productType,
        quantity: data.quantity,
        preferences: {
          style: data.style,
          colour: data.colour,
          material: data.material,
          timeframe: data.timeframe,
        },
        property_type: data.propertyType,
        property_age: data.propertyAge || null,
        ownership: data.ownership || null,
        address: data.address,
        city: data.city,
        state: data.state,
        postcode: data.postcode || null,
        additional_info: data.additionalInfo || null,
        configuration: data.configuration ?? null,
        privacy_consent: data.privacyConsent,
        marketing_consent: data.marketingConsent,
      });
      if (!error) {
        dbSuccess = true;
      } else {
        console.error("quote insert failed", error.code, error.message);
      }
    } catch (e) {
      console.error("supabase error in submitQuote", e);
    }

    // Send email notification via Resend to Contact@berihomes.co.uk & customer receipt
    const emailResult = await sendQuoteNotification(data);

    // If either DB insertion or email dispatch succeeds, we confirm success to the customer
    if (dbSuccess || emailResult.ok) {
      return { ok: true };
    }

    return {
      ok: false,
      error: emailResult.error
        ? `We couldn't process your request (${emailResult.error}). Please call us on 07309 822607.`
        : "We couldn't send your request just now. Please try again or call us on 07309 822607.",
    };
  });

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }): Promise<Result> => {
    let dbSuccess = false;
    try {
      const supabase = getPublicSupabase();
      const { error } = await supabase.from("enquiries").insert({
        kind: data.kind,
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        address: data.address || null,
        subject: data.subject || null,
        message: data.message || null,
        details: data.details,
      });
      if (!error) {
        dbSuccess = true;
      } else {
        console.error("enquiry insert failed", error.code, error.message);
      }
    } catch (e) {
      console.error("supabase error in submitEnquiry", e);
    }

    // Send email notification via Resend to Contact@berihomes.co.uk
    const emailResult = await sendEnquiryNotification(data);

    if (dbSuccess || emailResult.ok) {
      return { ok: true };
    }

    return {
      ok: false,
      error: emailResult.error
        ? `We couldn't process your message (${emailResult.error}). Please call us on 07309 822607.`
        : "We couldn't send your message just now. Please try again or call us on 07309 822607.",
    };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => newsletterSchema.parse(input))
  .handler(async ({ data }): Promise<Result> => {
    const supabase = getPublicSupabase();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: data.email.toLowerCase() });
    if (error) {
      if (error.code === "23505") return { ok: true, message: "You're already subscribed — thank you!" };
      console.error("newsletter insert failed", error.code, error.message);
      return { ok: false, error: "We couldn't subscribe you just now. Please try again." };
    }
    return { ok: true, message: "Thanks for subscribing. Look out for ideas and offers in your inbox." };
  });
