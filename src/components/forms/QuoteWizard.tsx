import { useEffect, useMemo, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Minus, Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, COLOURS, getProductsByCategory, PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";
import { img } from "@/lib/images";
import { submitQuote } from "@/lib/leads.functions";
import { quoteSchema, type QuoteData, type QuoteInput } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { useVisualiser } from "@/stores/visualiser-store";
import { ChoiceCard, ConsentCheckbox, Field, SelectInput, TextArea, TextInput } from "./fields";

const STEPS: { title: string; short: string; fields: FieldPath<QuoteInput>[] }[] = [
  { title: "Which product are you interested in?", short: "Product", fields: ["productCategory"] },
  { title: "Product type and quantity", short: "Type & quantity", fields: ["productType", "quantity"] },
  { title: "Style and preferences", short: "Preferences", fields: ["style", "colour", "material", "timeframe"] },
  { title: "Your details", short: "Your details", fields: ["firstName", "lastName", "email", "phone"] },
  { title: "About your property", short: "Property", fields: ["propertyType", "propertyAge", "ownership"] },
  { title: "Where is the property?", short: "Location", fields: ["address", "city", "state", "postcode"] },
  { title: "Review and submit", short: "Review", fields: ["additionalInfo", "privacyConsent"] },
];

const PROPERTY_TYPES = ["Detached house", "Semi-detached house", "Terraced house", "Bungalow", "Flat / apartment", "Commercial property"];
const PROPERTY_AGES = ["New build (0–10 years)", "10–30 years", "30–60 years", "Over 60 years / period", "Not sure"];
const OWNERSHIP = ["I own the property", "I'm a landlord", "I'm a tenant", "Other"];
const TIMEFRAMES = ["As soon as possible", "Within 3 months", "3–6 months", "Just researching"];
const COLOUR_OPTIONS = Object.values(COLOURS);

const CATEGORY_LABEL = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;

export function QuoteWizard({ initialProduct, initialCategory }: { initialProduct?: string | undefined; initialCategory?: string | undefined }) {
  const send = useServerFn(submitQuote);
  const pendingQuote = useVisualiser((s) => s.pendingQuote);
  const clearPendingQuote = useVisualiser((s) => s.clearPendingQuote);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [submitted, setSubmitted] = useState<QuoteData | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const preset = useMemo(() => {
    const product = initialProduct ? PRODUCTS.find((p) => p.slug === initialProduct) : undefined;
    const category = product?.category ?? (CATEGORIES.some((c) => c.slug === initialCategory) ? initialCategory : undefined);
    return { category: category ?? "", productType: product?.name ?? "" };
  }, [initialProduct, initialCategory]);

  const form = useForm<QuoteInput, unknown, QuoteData>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: {
      productCategory: preset.category,
      productType: preset.productType,
      quantity: 1,
      style: "",
      colour: "",
      material: "",
      timeframe: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      propertyType: "",
      propertyAge: "",
      ownership: "",
      address: "",
      city: "",
      state: "",
      postcode: "",
      additionalInfo: "",
      privacyConsent: false as unknown as true,
      marketingConsent: false,
    },
  });
  const { register, watch, setValue, trigger, handleSubmit, formState } = form;
  const errors = formState.errors;
  const values = watch();
  const current = STEPS[step] ?? { title: "", short: "", fields: [] as FieldPath<QuoteInput>[] };

  // Prefill from a visualiser design.
  useEffect(() => {
    if (!pendingQuote) return;
    const productName =
      pendingQuote.category === "doors" ? "Front Doors" : pendingQuote.category === "windows" ? "Casement Windows" : "Sectional Garage Doors";
    setValue("productCategory", pendingQuote.category);
    setValue("productType", productName);
    setValue("style", pendingQuote.style);
    setValue("colour", pendingQuote.colour);
    setValue("configuration", {
      style: pendingQuote.style,
      colour: pendingQuote.colour,
      glass: pendingQuote.glass,
      hardware: pendingQuote.hardware,
      source: "Visualiser",
    });
  }, [pendingQuote, setValue]);

  useEffect(() => {
    if (preset.category && preset.productType) setStep(2);
    else if (preset.category) setStep(1);
  }, [preset]);

  const products = values.productCategory ? getProductsByCategory(values.productCategory) : [];
  const selectedProduct = PRODUCTS.find((p) => p.name === values.productType);
  const styleOptions = selectedProduct?.styles ?? [];
  const materialOptions = selectedProduct?.materials ?? [];

  const go = async (next: number) => {
    if (next > step) {
      const ok = await trigger(current.fields);
      if (!ok) return;
    }
    setDir(next > step ? 1 : -1);
    setStep(next);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = handleSubmit(async (data) => {
    setServerError(null);
    try {
      const res = await send({ data });
      if (res.ok) {
        setSubmitted(data);
        clearPendingQuote();
      } else setServerError(res.error);
    } catch {
      setServerError("Something went wrong. Please check your details and try again.");
    }
  });

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl rounded-md border bg-background p-8 text-center shadow-card sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent">
          <CheckCircle2 className="h-9 w-9 text-primary" />
        </span>
        <h2 className="mt-6 text-3xl font-extrabold">Thank you, {submitted.firstName}!</h2>
        <p className="mt-3 text-muted-foreground">
          Your quote request for <strong className="text-foreground">{submitted.productType}</strong> has been received. A design
          consultant will contact you on {submitted.phone} or {submitted.email} within one working day to arrange your free survey.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link to="/inspiration">Browse inspiration</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Need to talk sooner? Call {SITE.phone}.</p>
      </motion.div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-12">
      {/* Progress */}
      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="lg:hidden">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">
              Step {step + 1} of {STEPS.length}
            </span>
            <span className="text-muted-foreground">{current.short}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
            <motion.div className="h-full bg-primary" animate={{ width: `${progress}%` }} />
          </div>
        </div>
        <ol className="hidden space-y-1 lg:block" aria-label="Quote progress">
          {STEPS.map((s, i) => {
            const state = i < step ? "done" : i === step ? "current" : "todo";
            return (
              <li key={s.short}>
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => go(i)}
                  aria-current={state === "current" ? "step" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors",
                    state === "current" && "bg-secondary font-semibold",
                    state === "todo" && "text-muted-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
                      state === "done" && "border-primary bg-primary text-primary-foreground",
                      state === "current" && "border-primary text-primary",
                    )}
                  >
                    {state === "done" ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  {s.short}
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      <form onSubmit={(e) => (step === STEPS.length - 1 ? onSubmit(e) : (e.preventDefault(), go(step + 1)))} noValidate className="min-w-0">
        <div className="overflow-hidden rounded-md border bg-background p-6 shadow-card sm:p-10">
          <p className="eyebrow">Step {step + 1}</p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{current.title}</h2>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -30 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              {step === 0 && (
                <div role="radiogroup" aria-label="Product category" className="grid gap-3 sm:grid-cols-2">
                  {CATEGORIES.map((c) => (
                    <ChoiceCard
                      key={c.slug}
                      selected={values.productCategory === c.slug}
                      onSelect={() => {
                        setValue("productCategory", c.slug, { shouldValidate: true });
                        if (values.productCategory !== c.slug) setValue("productType", "");
                      }}
                    >
                      <img src={img(c.image)} alt="" className="h-16 w-20 shrink-0 rounded-sm object-cover" />
                      <span>
                        <span className="block font-display font-bold">{c.name}</span>
                        <span className="text-xs text-muted-foreground">{c.highlights.join(" · ")}</span>
                      </span>
                    </ChoiceCard>
                  ))}
                  {errors.productCategory && <p className="text-sm text-destructive sm:col-span-2">{errors.productCategory.message}</p>}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-8">
                  <div role="radiogroup" aria-label="Product type" className="grid gap-3 sm:grid-cols-2">
                    {products.map((p) => (
                      <ChoiceCard key={p.slug} selected={values.productType === p.name} onSelect={() => setValue("productType", p.name, { shouldValidate: true })}>
                        <img src={img(p.image)} alt="" className="h-12 w-14 shrink-0 rounded-sm object-cover" />
                        <span className="min-w-0">
                          <span className="block text-sm font-bold">{p.name}</span>
                          <span className="line-clamp-1 text-xs text-muted-foreground">{p.summary}</span>
                        </span>
                      </ChoiceCard>
                    ))}
                    <ChoiceCard selected={values.productType === "Not sure yet"} onSelect={() => setValue("productType", "Not sure yet", { shouldValidate: true })}>
                      <span className="text-sm font-bold">Not sure yet — I’d like advice</span>
                    </ChoiceCard>
                    {errors.productType && <p className="text-sm text-destructive sm:col-span-2">{errors.productType.message}</p>}
                  </div>
                  <Field label="How many do you need?" htmlFor="q-quantity" error={errors.quantity?.message} required>
                    <div className="flex items-center gap-2">
                      <Button type="button" variant="outline" size="icon" aria-label="Decrease" onClick={() => setValue("quantity", Math.max(1, Number(values.quantity) - 1))}>
                        <Minus />
                      </Button>
                      <TextInput id="q-quantity" type="number" min={1} max={100} className="w-24 text-center" {...register("quantity")} />
                      <Button type="button" variant="outline" size="icon" aria-label="Increase" onClick={() => setValue("quantity", Math.min(100, Number(values.quantity) + 1))}>
                        <Plus />
                      </Button>
                    </div>
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  {styleOptions.length > 0 && (
                    <fieldset>
                      <legend className="text-sm font-semibold">Preferred style</legend>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {[...styleOptions, "Undecided"].map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setValue("style", s)}
                            aria-pressed={values.style === s}
                            className={cn("rounded-full border-2 px-4 py-2 text-sm font-medium transition-colors", values.style === s ? "border-primary bg-accent text-accent-foreground" : "hover:border-foreground/30")}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                  <fieldset>
                    <legend className="text-sm font-semibold">Preferred colour</legend>
                    <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
                      {COLOUR_OPTIONS.map((c) => (
                        <button
                          type="button"
                          key={c.name}
                          onClick={() => setValue("colour", c.name)}
                          aria-pressed={values.colour === c.name}
                          className="group flex flex-col items-center gap-1.5 text-center"
                        >
                          <span
                            className={cn("h-12 w-12 rounded-full border-2 transition-all", values.colour === c.name ? "border-primary ring-4 ring-primary/20" : "border-border group-hover:scale-105")}
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-[0.7rem] leading-tight text-muted-foreground">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {materialOptions.length > 0 && (
                      <Field label="Preferred material" htmlFor="q-material">
                        <SelectInput id="q-material" {...register("material")}>
                          <option value="">No preference</option>
                          {materialOptions.map((m) => (
                            <option key={m}>{m}</option>
                          ))}
                        </SelectInput>
                      </Field>
                    )}
                    <Field label="When would you like the work done?" htmlFor="q-timeframe">
                      <SelectInput id="q-timeframe" {...register("timeframe")}>
                        <option value="">Select…</option>
                        {TIMEFRAMES.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </SelectInput>
                    </Field>
                  </div>
                  {values.configuration && (
                    <p className="rounded-md bg-accent p-4 text-sm text-accent-foreground">
                      Your visualiser design is attached: {Object.entries(values.configuration).filter(([k]) => k !== "source").map(([, v]) => v).join(" · ")}
                    </p>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="First name" htmlFor="q-first" error={errors.firstName?.message} required>
                    <TextInput id="q-first" autoComplete="given-name" aria-invalid={!!errors.firstName} {...register("firstName")} />
                  </Field>
                  <Field label="Last name" htmlFor="q-last" error={errors.lastName?.message} required>
                    <TextInput id="q-last" autoComplete="family-name" aria-invalid={!!errors.lastName} {...register("lastName")} />
                  </Field>
                  <Field label="Email address" htmlFor="q-email" error={errors.email?.message} required>
                    <TextInput id="q-email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
                  </Field>
                  <Field label="Telephone number" htmlFor="q-phone" error={errors.phone?.message} required>
                    <TextInput id="q-phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
                  </Field>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div role="radiogroup" aria-label="Property type" className="grid gap-3 sm:grid-cols-3">
                    {PROPERTY_TYPES.map((t) => (
                      <ChoiceCard key={t} selected={values.propertyType === t} onSelect={() => setValue("propertyType", t, { shouldValidate: true })} className="justify-center py-5 text-center text-sm font-semibold">
                        {t}
                      </ChoiceCard>
                    ))}
                  </div>
                  {errors.propertyType && <p className="text-sm text-destructive">{errors.propertyType.message}</p>}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Approximate age of property" htmlFor="q-age">
                      <SelectInput id="q-age" {...register("propertyAge")}>
                        <option value="">Select…</option>
                        {PROPERTY_AGES.map((a) => (
                          <option key={a}>{a}</option>
                        ))}
                      </SelectInput>
                    </Field>
                    <Field label="Ownership" htmlFor="q-own">
                      <SelectInput id="q-own" {...register("ownership")}>
                        <option value="">Select…</option>
                        {OWNERSHIP.map((a) => (
                          <option key={a}>{a}</option>
                        ))}
                      </SelectInput>
                    </Field>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Address" htmlFor="q-address" error={errors.address?.message} required className="sm:col-span-2">
                    <TextInput id="q-address" autoComplete="street-address" aria-invalid={!!errors.address} {...register("address")} />
                  </Field>
                  <Field label="City" htmlFor="q-city" error={errors.city?.message} required>
                    <TextInput id="q-city" autoComplete="address-level2" aria-invalid={!!errors.city} {...register("city")} />
                  </Field>
                  <Field label="State" htmlFor="q-state" error={errors.state?.message} required>
                    <TextInput id="q-state" autoComplete="address-level1" aria-invalid={!!errors.state} {...register("state")} />
                  </Field>
                  <Field label="Postcode (optional)" htmlFor="q-postcode">
                    <TextInput id="q-postcode" autoComplete="postal-code" {...register("postcode")} />
                  </Field>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-6">
                  <dl className="divide-y rounded-md border">
                    {[
                      { label: "Product", value: `${CATEGORY_LABEL(values.productCategory)} — ${values.productType} × ${values.quantity}`, step: 1 },
                      { label: "Preferences", value: [values.style, values.colour, values.material, values.timeframe].filter(Boolean).join(" · ") || "No preference", step: 2 },
                      { label: "Your details", value: `${values.firstName} ${values.lastName} · ${values.email} · ${values.phone}`, step: 3 },
                      { label: "Property", value: [values.propertyType, values.propertyAge, values.ownership].filter(Boolean).join(" · "), step: 4 },
                      { label: "Location", value: [values.address, values.city, values.state, values.postcode].filter(Boolean).join(", "), step: 5 },
                    ].map((row) => (
                      <div key={row.label} className="flex items-start gap-4 p-4">
                        <dt className="w-28 shrink-0 text-sm font-semibold">{row.label}</dt>
                        <dd className="flex-1 text-sm text-muted-foreground">{row.value}</dd>
                        <button type="button" onClick={() => go(row.step)} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                          <Pencil className="h-3 w-3" /> Edit
                        </button>
                      </div>
                    ))}
                  </dl>
                  <Field label="Anything else we should know?" htmlFor="q-info" error={errors.additionalInfo?.message} hint="Sizes, access, parking, preferred survey times…">
                    <TextArea id="q-info" {...register("additionalInfo")} />
                  </Field>
                  <div className="space-y-3">
                    <ConsentCheckbox id="q-consent" error={errors.privacyConsent?.message} {...register("privacyConsent")}>
                      I agree to Beri Nyuy Group contacting me about this quote and processing my details as described in the{" "}
                      <Link to="/privacy" className="font-semibold text-primary underline">
                        privacy policy
                      </Link>
                      . <span className="text-primary">*</span>
                    </ConsentCheckbox>
                    <ConsentCheckbox id="q-marketing" {...register("marketingConsent")}>
                      Send me occasional ideas and offers by email (optional).
                    </ConsentCheckbox>
                  </div>
                  {serverError && <p className="text-sm font-medium text-destructive">{serverError}</p>}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between gap-3 border-t pt-6">
            <Button type="button" variant="ghost" onClick={() => go(step - 1)} disabled={step === 0}>
              <ArrowLeft /> Previous
            </Button>
            {step < STEPS.length - 1 ? (
              <Button type="submit" size="lg">
                Next <ArrowRight />
              </Button>
            ) : (
              <Button type="submit" size="lg" disabled={formState.isSubmitting}>
                {formState.isSubmitting && <Loader2 className="animate-spin" />} Submit quote request
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
