import type { EnquiryInput, QuoteData } from "./schemas";

function escapeHtml(str: unknown): string {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

type SendEmailPayload = {
  from?: string;
  to: string | string[];
  reply_to?: string;
  subject: string;
  html: string;
};

export function getResendApiKey(): string | undefined {
  const g = globalThis as unknown as {
    process?: { env?: Record<string, string | undefined> };
    __ENV__?: Record<string, string | undefined>;
  };
  const raw =
    process.env["RESEND_API_KEY"] ||
    process.env["VITE_RESEND_API_KEY"] ||
    g?.process?.env?.["RESEND_API_KEY"] ||
    g?.process?.env?.["VITE_RESEND_API_KEY"] ||
    g?.__ENV__?.["RESEND_API_KEY"] ||
    g?.__ENV__?.["VITE_RESEND_API_KEY"] ||
    (typeof import.meta !== "undefined" &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.["VITE_RESEND_API_KEY"]) ||
    (typeof import.meta !== "undefined" &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.["RESEND_API_KEY"]);

  if (!raw || typeof raw !== "string") return undefined;
  return raw.replace(/^["']|["']$/g, "").trim();
}

export function getNotificationEmail(): string {
  const g = globalThis as unknown as {
    process?: { env?: Record<string, string | undefined> };
    __ENV__?: Record<string, string | undefined>;
  };
  const val =
    process.env["NOTIFICATION_EMAIL"] ||
    process.env["VITE_NOTIFICATION_EMAIL"] ||
    g?.process?.env?.["NOTIFICATION_EMAIL"] ||
    g?.__ENV__?.["NOTIFICATION_EMAIL"] ||
    "contact@berihomes.co.uk";
  return String(val).toLowerCase().trim();
}

export function getResendFromEmail(): string {
  const g = globalThis as unknown as {
    process?: { env?: Record<string, string | undefined> };
    __ENV__?: Record<string, string | undefined>;
  };
  const val =
    process.env["RESEND_FROM_EMAIL"] ||
    process.env["VITE_RESEND_FROM_EMAIL"] ||
    g?.process?.env?.["RESEND_FROM_EMAIL"] ||
    g?.__ENV__?.["RESEND_FROM_EMAIL"] ||
    "BERI Home Improvement <onboarding@resend.dev>";
  return String(val).trim();
}

/**
 * Dispatches an email via the Resend API using standard fetch.
 * Returns { ok: true } on success or { ok: false, error: string } on failure.
 */
export async function sendEmailWithResend(payload: SendEmailPayload): Promise<{ ok: boolean; error?: string }> {
  const apiKey = getResendApiKey();
  const defaultTo = getNotificationEmail();
  const defaultFrom = getResendFromEmail();

  if (!apiKey) {
    console.warn(
      "[Resend] RESEND_API_KEY is not set. Email not sent. Please add your key to environment secrets."
    );
    return { ok: false, error: "RESEND_API_KEY is not configured on this server environment" };
  }

  const from = payload.from || defaultFrom;
  const to = Array.isArray(payload.to)
    ? payload.to.map((e) => e.toLowerCase().trim())
    : [(payload.to || defaultTo).toLowerCase().trim()];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: payload.reply_to,
        subject: payload.subject,
        html: payload.html,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("[Resend] API error response:", res.status, errorText);
      return { ok: false, error: `Resend error (${res.status}): ${errorText}` };
    }

    const data = await res.json();
    return { ok: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[Resend] Network/send error:", message);
    return { ok: false, error: message };
  }
}

/**
 * Formats and sends a full Quote Request notification to the BERI admin email,
 * and optionally sends a confirmation receipt to the customer.
 */
export async function sendQuoteNotification(data: QuoteData) {
  const adminEmail = (process.env["NOTIFICATION_EMAIL"] || "contact@berihomes.co.uk").toLowerCase().trim();
  const fullName = `${data.firstName} ${data.lastName}`.trim();
  const phoneClean = data.phone.replace(/\s+/g, "");

  const rows = [
    ["Product Category", data.productCategory],
    ["Product Type", data.productType],
    ["Quantity", String(data.quantity)],
    ["Style / Design", data.style || "Standard"],
    ["Colour / Finish", data.colour || "Not specified"],
    ["Material", data.material || "Not specified"],
    ["Timeframe", data.timeframe || "Not specified"],
    ["Property Type", data.propertyType],
    ["Property Age", data.propertyAge || "Not specified"],
    ["Ownership", data.ownership || "Not specified"],
    ["Address", data.address],
    ["City / Town", data.city],
    ["County / State", data.state],
    ["Postcode", data.postcode || "Not specified"],
    ["Marketing Consent", data.marketingConsent ? "Yes" : "No"],
  ];

  let configHtml = "";
  if (data.configuration && Object.keys(data.configuration).length > 0) {
    const configRows = Object.entries(data.configuration)
      .map(
        ([k, v]) => `<tr>
          <td style="padding: 6px 12px; font-weight: 600; color: #475569; width: 35%; border-bottom: 1px solid #e2e8f0;">${escapeHtml(k)}</td>
          <td style="padding: 6px 12px; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${escapeHtml(v)}</td>
        </tr>`
      )
      .join("");
    configHtml = `
      <h3 style="font-size: 16px; margin: 20px 0 8px 0; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 4px;">Configuration Details</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tbody>${configRows}</tbody>
      </table>
    `;
  }

  const tableRows = rows
    .map(
      ([k, v]) => `<tr>
        <td style="padding: 8px 12px; font-weight: 600; color: #475569; width: 35%; border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">${escapeHtml(k)}</td>
        <td style="padding: 8px 12px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(v)}</td>
      </tr>`
    )
    .join("");

  const additionalNotesHtml = data.additionalInfo
    ? `<div style="margin-top: 16px; padding: 14px; background-color: #f1f5f9; border-radius: 6px; border-left: 4px solid #0284c7;">
        <strong style="color: #0f172a; display: block; margin-bottom: 6px;">Customer Notes:</strong>
        <p style="margin: 0; color: #334155; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(data.additionalInfo)}</p>
      </div>`
    : "";

  const adminHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>New Quote Request</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a;">
        <div style="max-width: 640px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="background-color: #0f172a; padding: 24px; color: #ffffff;">
            <p style="margin: 0 0 6px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #94a3b8;">BERI Home Improvement &bull; New Lead</p>
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff;">New Online Quote Request</h1>
            <p style="margin: 8px 0 0 0; font-size: 14px; color: #cbd5e1;">From <strong>${escapeHtml(fullName)}</strong> (${escapeHtml(data.productCategory)})</p>
          </div>

          <div style="padding: 24px;">
            <div style="display: flex; gap: 12px; margin-bottom: 24px; background-color: #f8fafc; padding: 16px; border-radius: 6px; border: 1px solid #e2e8f0;">
              <div>
                <p style="margin: 0; font-size: 13px; color: #64748b;">Customer Contact</p>
                <p style="margin: 4px 0 0 0; font-size: 16px; font-weight: 700; color: #0f172a;">${escapeHtml(fullName)}</p>
                <p style="margin: 4px 0 0 0; font-size: 14px;">
                  <a href="mailto:${escapeHtml(data.email)}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${escapeHtml(data.email)}</a>
                  &bull;
                  <a href="tel:${escapeHtml(phoneClean)}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${escapeHtml(data.phone)}</a>
                </p>
              </div>
            </div>

            <h3 style="font-size: 16px; margin: 0 0 12px 0; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">Project Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
              <tbody>
                ${tableRows}
              </tbody>
            </table>

            ${configHtml}
            ${additionalNotesHtml}

            <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center;">
              <a href="mailto:${escapeHtml(data.email)}?subject=Re:%20Your%20Quote%20Request%20-%20BERI%20Home%20Improvement" style="display: inline-block; background-color: #0f172a; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; margin-right: 8px;">Reply via Email</a>
              <a href="tel:${escapeHtml(phoneClean)}" style="display: inline-block; background-color: #0284c7; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px;">Call Customer</a>
            </div>
          </div>

          <div style="background-color: #f8fafc; padding: 16px 24px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; text-align: center;">
            BERI Home Improvement &bull; Beri Nyuy Group Limited &bull; Willenhall, UK
          </div>
        </div>
      </body>
    </html>
  `;

  // 1. Send notification to BERI staff
  const staffResult = await sendEmailWithResend({
    to: adminEmail,
    reply_to: data.email,
    subject: `New Quote Request: ${data.productCategory} (${fullName})`,
    html: adminHtml,
  });

  // 2. Send customer confirmation receipt
  const customerHtml = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0;">
          <div style="background-color: #0f172a; padding: 28px; color: #ffffff; text-align: center;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff; letter-spacing: 0.5px;">BERI HOME IMPROVEMENT</h1>
            <p style="margin: 6px 0 0 0; font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px;">A division of Beri Nyuy Group Limited</p>
          </div>
          <div style="padding: 28px;">
            <h2 style="margin: 0 0 12px 0; font-size: 18px; color: #0f172a;">Thank you for your enquiry, ${escapeHtml(data.firstName)}!</h2>
            <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #334155;">
              We have safely received your quote request for <strong>${escapeHtml(data.productCategory)}</strong> (${escapeHtml(data.productType)}).
            </p>
            <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #334155;">
              One of our design and installation specialists is reviewing your requirements and will be in touch within <strong>one working day</strong> to discuss specifications and provide your quotation.
            </p>
            
            <div style="background-color: #f8fafc; border-radius: 6px; padding: 16px; margin: 20px 0; border: 1px solid #e2e8f0;">
              <h4 style="margin: 0 0 8px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b;">Summary of Your Request</h4>
              <p style="margin: 2px 0; font-size: 13px; color: #1e293b;"><strong>Product:</strong> ${escapeHtml(data.productCategory)} - ${escapeHtml(data.productType)}</p>
              <p style="margin: 2px 0; font-size: 13px; color: #1e293b;"><strong>Quantity:</strong> ${escapeHtml(String(data.quantity))}</p>
              <p style="margin: 2px 0; font-size: 13px; color: #1e293b;"><strong>Installation Location:</strong> ${escapeHtml(data.address)}, ${escapeHtml(data.city)} ${escapeHtml(data.postcode)}</p>
            </div>

            <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #334155;">
              If you have any urgent questions or adjustments in the meantime, feel free to reply directly to this email or call us on <strong>07309 822607</strong>.
            </p>
            <p style="margin: 24px 0 0 0; font-size: 14px; color: #0f172a; font-weight: 600;">
              Warm regards,<br />
              <span style="font-weight: 400; color: #64748b;">The BERI Home Improvement Team</span>
            </p>
          </div>
          <div style="background-color: #f8fafc; padding: 16px 28px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; text-align: center;">
            BERI Home Improvement &bull; 4 Rose Gardens, Willenhall, WV13 3BR &bull; Contact@berihomes.co.uk
          </div>
        </div>
      </body>
    </html>
  `;

  // Send customer receipt asynchronously (skip if in trial mode with external recipient to prevent 403 error)
  const fromAddress = getResendFromEmail();
  const isCustomDomain = !fromAddress.includes("onboarding@resend.dev");
  const isSelf = data.email.toLowerCase().trim() === adminEmail;

  if (isCustomDomain || isSelf) {
    sendEmailWithResend({
      to: data.email,
      subject: `We've received your quote request - BERI Home Improvement`,
      html: customerHtml,
    }).catch((err) => console.error("[Resend] Customer receipt error:", err));
  } else {
    console.info(
      "[Resend] Sandbox mode: external customer receipt skipped until custom domain is verified in Resend."
    );
  }

  return staffResult;
}

/**
 * Formats and sends a general Enquiry / Contact notification to the BERI admin email.
 */
export async function sendEnquiryNotification(data: EnquiryInput) {
  const adminEmail = (process.env["NOTIFICATION_EMAIL"] || "contact@berihomes.co.uk").toLowerCase().trim();
  const kindLabels: Record<string, string> = {
    contact: "General Contact Enquiry",
    brochure: "Brochure Download Request",
    service_visit: "Service Visit Request",
    report_issue: "Issue Report",
    order_enquiry: "Order Enquiry",
    replacement_parts: "Replacement Parts Enquiry",
    careers: "Careers Application / Enquiry",
  };

  const title = kindLabels[data.kind] || "Website Enquiry";
  const phoneClean = data.phone?.replace(/\s+/g, "") || "";

  let detailsRows = "";
  if (data.details && Object.keys(data.details).length > 0) {
    detailsRows = Object.entries(data.details)
      .map(
        ([k, v]) => `<tr>
          <td style="padding: 6px 12px; font-weight: 600; color: #475569; width: 35%; border-bottom: 1px solid #e2e8f0; background-color: #f8fafc;">${escapeHtml(k)}</td>
          <td style="padding: 6px 12px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(v)}</td>
        </tr>`
      )
      .join("");
  }

  const adminHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(title)}</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a;">
        <div style="max-width: 640px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="background-color: #0f172a; padding: 24px; color: #ffffff;">
            <p style="margin: 0 0 6px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #94a3b8;">BERI Home Improvement &bull; Website Submission</p>
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff;">${escapeHtml(title)}</h1>
            <p style="margin: 8px 0 0 0; font-size: 14px; color: #cbd5e1;">From <strong>${escapeHtml(data.name)}</strong></p>
          </div>

          <div style="padding: 24px;">
            <div style="margin-bottom: 24px; background-color: #f8fafc; padding: 16px; border-radius: 6px; border: 1px solid #e2e8f0;">
              <p style="margin: 0; font-size: 13px; color: #64748b;">Sender Information</p>
              <p style="margin: 4px 0 0 0; font-size: 16px; font-weight: 700; color: #0f172a;">${escapeHtml(data.name)}</p>
              <p style="margin: 4px 0 0 0; font-size: 14px;">
                <a href="mailto:${escapeHtml(data.email)}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${escapeHtml(data.email)}</a>
                ${data.phone ? `&bull; <a href="tel:${escapeHtml(phoneClean)}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${escapeHtml(data.phone)}</a>` : ""}
              </p>
              ${data.address ? `<p style="margin: 6px 0 0 0; font-size: 13px; color: #475569;"><strong>Address:</strong> ${escapeHtml(data.address)}</p>` : ""}
              ${data.subject ? `<p style="margin: 6px 0 0 0; font-size: 13px; color: #475569;"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>` : ""}
            </div>

            ${
              data.message
                ? `<div style="margin-bottom: 24px;">
                    <h3 style="font-size: 15px; margin: 0 0 8px 0; color: #0f172a;">Message</h3>
                    <div style="padding: 16px; background-color: #f8fafc; border-radius: 6px; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
                  </div>`
                : ""
            }

            ${
              detailsRows
                ? `<h3 style="font-size: 15px; margin: 0 0 8px 0; color: #0f172a;">Additional Details</h3>
                   <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
                     <tbody>${detailsRows}</tbody>
                   </table>`
                : ""
            }

            <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center;">
              <a href="mailto:${escapeHtml(data.email)}?subject=Re:%20${encodeURIComponent(data.subject || title)}" style="display: inline-block; background-color: #0f172a; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; margin-right: 8px;">Reply via Email</a>
              ${data.phone ? `<a href="tel:${escapeHtml(phoneClean)}" style="display: inline-block; background-color: #0284c7; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px;">Call Sender</a>` : ""}
            </div>
          </div>

          <div style="background-color: #f8fafc; padding: 16px 24px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; text-align: center;">
            BERI Home Improvement &bull; Beri Nyuy Group Limited &bull; Willenhall, UK
          </div>
        </div>
      </body>
    </html>
  `;

  return sendEmailWithResend({
    to: adminEmail,
    reply_to: data.email,
    subject: `Website Enquiry: ${title} (${data.name})`,
    html: adminHtml,
  });
}

