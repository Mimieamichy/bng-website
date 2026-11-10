import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitEnquiry } from "@/lib/leads.functions";
import { enquirySchema, type EnquiryInput, type EnquiryKind } from "@/lib/schemas";
import { ConsentCheckbox, Field, SelectInput, TextArea, TextInput } from "./fields";

export type ExtraField = { name: string; label: string; type?: "text" | "select"; options?: string[]; required?: boolean; placeholder?: string };

export function EnquiryForm({
  kind,
  submitLabel = "Send message",
  showPhone = true,
  showAddress = false,
  subjectOptions,
  extraFields = [],
  messageLabel = "Your message",
  messageRequired = true,
  successTitle = "Thank you — we’ve received your message",
  successText = "A member of our team will be in touch within one working day.",
  idPrefix = kind,
}: {
  kind: EnquiryKind;
  submitLabel?: string;
  showPhone?: boolean;
  showAddress?: boolean;
  subjectOptions?: string[];
  extraFields?: ExtraField[];
  messageLabel?: string;
  messageRequired?: boolean;
  successTitle?: string;
  successText?: string;
  idPrefix?: string;
}) {
  const send = useServerFn(submitEnquiry);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [extraErrors, setExtraErrors] = useState<Record<string, string>>({});

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      kind,
      name: "",
      email: "",
      phone: "",
      address: "",
      subject: subjectOptions?.[0] ?? "",
      message: "",
      details: {},
      privacyConsent: false as unknown as true,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const details = (values.details ?? {}) as Record<string, string>;
    const missing: Record<string, string> = {};
    for (const f of extraFields) if (f.required && !details[f.name]?.trim()) missing[f.name] = `Enter ${f.label.toLowerCase()}`;
    if (messageRequired && !values.message?.trim()) missing["__message"] = "Please add a few details";
    setExtraErrors(missing);
    if (Object.keys(missing).length) return;
    try {
      const res = await send({ data: { ...values, kind } });
      if (res.ok) {
        setDone(true);
        reset();
      } else setServerError(res.error);
    } catch {
      setServerError("Something went wrong. Please check your details and try again.");
    }
  });

  if (done) {
    return (
      <div className="rounded-md border bg-background p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
        <h3 className="mt-4 text-2xl font-bold">{successTitle}</h3>
        <p className="mt-2 text-muted-foreground">{successText}</p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Send another
        </Button>
      </div>
    );
  }

  const id = (n: string) => `${idPrefix}-${n}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" htmlFor={id("name")} error={errors.name?.message} required>
        <TextInput id={id("name")} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
      </Field>
      <Field label="Email address" htmlFor={id("email")} error={errors.email?.message} required>
        <TextInput id={id("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
      </Field>
      {showPhone && (
        <Field label="Telephone" htmlFor={id("phone")} error={errors.phone?.message}>
          <TextInput id={id("phone")} type="tel" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
      )}
      {subjectOptions && (
        <Field label="Topic" htmlFor={id("subject")}>
          <SelectInput id={id("subject")} {...register("subject")}>
            {subjectOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </SelectInput>
        </Field>
      )}
      {extraFields.map((f) => (
        <Field key={f.name} label={f.label} htmlFor={id(f.name)} error={extraErrors[f.name]} required={f.required}>
          {f.type === "select" ? (
            <SelectInput id={id(f.name)} {...register(`details.${f.name}` as const)}>
              <option value="">Select…</option>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectInput>
          ) : (
            <TextInput id={id(f.name)} placeholder={f.placeholder} {...register(`details.${f.name}` as const)} />
          )}
        </Field>
      ))}
      {showAddress && (
        <Field label="Address" htmlFor={id("address")} className="sm:col-span-2">
          <TextInput id={id("address")} autoComplete="street-address" {...register("address")} />
        </Field>
      )}
      <Field label={messageLabel} htmlFor={id("message")} error={errors.message?.message ?? extraErrors["__message"]} required={messageRequired} className="sm:col-span-2">
        <TextArea id={id("message")} aria-invalid={!!(errors.message || extraErrors["__message"])} {...register("message")} />
      </Field>
      <div className="sm:col-span-2">
        <ConsentCheckbox id={id("consent")} error={errors.privacyConsent?.message} {...register("privacyConsent")}>
          I agree to BERI Home Improvement processing my details to respond to this enquiry, as described in the{" "}
          <Link to="/privacy" className="font-semibold text-primary underline">
            privacy policy
          </Link>
          .
        </ConsentCheckbox>
      </div>
      {serverError && <p className="text-sm font-medium text-destructive sm:col-span-2">{serverError}</p>}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />} {submitLabel}
        </Button>
      </div>
    </form>
  );
}
