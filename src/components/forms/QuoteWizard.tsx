import { useEffect, useMemo, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Minus, Pencil, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, COLOURS, DUAL_COLOURS, getProductsByCategory, PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";
import { img } from "@/lib/images";
import { submitQuote } from "@/lib/leads.functions";
import { quoteSchema, type QuoteData, type QuoteInput } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { useVisualiser } from "@/stores/visualiser-store";
import { ChoiceCard, ConsentCheckbox, Field, SelectInput, TextArea, TextInput } from "./fields";

const STEPS: { title: string; short: string; fields: FieldPath<QuoteInput>[] }[] = [
  { title: "Product & specifications", short: "Product", fields: ["productCategory", "productType", "quantity"] },
  { title: "Your details & property", short: "Your details", fields: ["firstName", "lastName", "email", "phone", "propertyType"] },
  { title: "Property location & submit", short: "Location & submit", fields: ["address", "city", "state", "postcode", "privacyConsent"] },
];

const PROPERTY_TYPES = ["Detached house", "Semi-detached house", "Terraced house", "Bungalow", "Flat / apartment", "Commercial property"];
const PROPERTY_AGES = ["New build (0–10 years)", "10–30 years", "30–60 years", "Over 60 years / period", "Not sure"];
const OWNERSHIP = ["I own the property", "I'm a landlord", "I'm a tenant", "Other"];
const TIMEFRAMES = ["As soon as possible", "Within 3 months", "3–6 months", "Just researching"];
const COLOUR_OPTIONS = Object.values(COLOURS);

const CATEGORY_LABEL = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;

function getVisualiserProduct(category: string, style: string): { category: string; productType: string } {
  if (category === "doors") {
    return { category: "doors", productType: "Front Doors" };
  }
  if (category === "windows") {
    if (style === "Flush casement") return { category: "windows", productType: "Flush Casement Windows" };
    if (style === "Sliding sash") return { category: "windows", productType: "Sliding Sash Windows" };
    if (style === "Tilt & turn") return { category: "windows", productType: "Tilt & Turn Windows" };
    return { category: "windows", productType: "Casement Windows" };
  }
  if (category === "garage-doors") {
    if (style === "Roller") return { category: "garage-doors", productType: "Roller Garage Doors" };
    if (style === "Panelled up-and-over") return { category: "garage-doors", productType: "Up-and-Over Garage Doors" };
    return { category: "garage-doors", productType: "Sectional Garage Doors" };
  }
  return { category: "doors", productType: "Front Doors" };
}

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

  // Auto-fill from Visualiser design and jump directly to contact details
  useEffect(() => {
    if (!pendingQuote) return;
    const { category, productType } = getVisualiserProduct(pendingQuote.category, pendingQuote.style);
    setValue("productCategory", category, { shouldValidate: true });
    setValue("productType", productType, { shouldValidate: true });
    setValue("style", pendingQuote.style);
    const colourDesc = pendingQuote.isDualColour
      ? `${pendingQuote.colour} & ${pendingQuote.secondaryColour ?? "Pure White"} (Dual)`
      : pendingQuote.colour;
    setValue("colour", colourDesc);
    setValue("quantity", 1);
    setValue("configuration", {
      category: pendingQuote.category,
      style: pendingQuote.style,
      colour: colourDesc,
      glass: pendingQuote.glass,
      hardware: pendingQuote.hardware,
      source: "Visualiser",
    });
    // Take user straight to contact details since their design is ready!
    setStep(1);
  }, [pendingQuote, setValue]);

  useEffect(() => {
    if (preset.category && preset.productType) {
      setValue("productCategory", preset.category, { shouldValidate: true });
      setValue("productType", preset.productType, { shouldValidate: true });
      setStep(1);
    } else if (preset.category) {
      setValue("productCategory", preset.category, { shouldValidate: true });
    }
  }, [preset, setValue]);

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
          <p className="eyebrow">Step {step + 1} of {STEPS.length}</p>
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
              {/* STEP 1: Product & Specifications */}
              {step === 0 && (
                <div className="space-y-8">
                  {/* Visualiser banner if design is attached */}
                  {values.configuration && (
                    <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm">
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 shrink-0 text-primary" />
                        <div>
                          <p className="font-bold text-foreground">Visualiser design attached</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {values.productType} · {values.style} · {values.colour}
                            {values.configuration["glass"] && ` · ${values.configuration["glass"]} glass`}
                            {values.configuration["hardware"] && ` · ${values.configuration["hardware"]} hardware`}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 1. Category */}
                  <div>
                    <label className="text-sm font-semibold text-foreground">1. Choose a product category</label>
                    <div role="radiogroup" aria-label="Product category" className="mt-3 grid gap-3 grid-cols-2 sm:grid-cols-3">
                      {CATEGORIES.map((c) => (
                        <ChoiceCard
                          key={c.slug}
                          selected={values.productCategory === c.slug}
                          onSelect={() => {
                            setValue("productCategory", c.slug, { shouldValidate: true });
                            if (values.productCategory !== c.slug) setValue("productType", "");
                          }}
                          className="p-3"
                        >
                          <img src={img(c.image)} alt="" className="h-12 w-14 shrink-0 rounded-sm object-cover" />
                          <span className="min-w-0">
                            <span className="block text-sm font-bold truncate">{c.name}</span>
                          </span>
                        </ChoiceCard>
                      ))}
                    </div>
                    {errors.productCategory && <p className="mt-2 text-sm text-destructive">{errors.productCategory.message}</p>}
                  </div>

                  {/* 2. Product Type */}
                  {values.productCategory && (
                    <div>
                      <label className="text-sm font-semibold text-foreground">2. Select the specific product</label>
                      <div role="radiogroup" aria-label="Product type" className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {products.map((p) => (
                          <ChoiceCard key={p.slug} selected={values.productType === p.name} onSelect={() => setValue("productType", p.name, { shouldValidate: true })} className="p-3">
                            <img src={img(p.image)} alt="" className="h-11 w-12 shrink-0 rounded-sm object-cover" />
                            <span className="min-w-0">
                              <span className="block text-sm font-bold truncate">{p.name}</span>
                              <span className="line-clamp-1 text-xs text-muted-foreground">{p.summary}</span>
                            </span>
                          </ChoiceCard>
                        ))}
                        <ChoiceCard selected={values.productType === "Not sure yet"} onSelect={() => setValue("productType", "Not sure yet", { shouldValidate: true })} className="p-3">
                          <span className="text-sm font-bold">Not sure yet — I’d like expert advice</span>
                        </ChoiceCard>
                      </div>
                      {errors.productType && <p className="mt-2 text-sm text-destructive">{errors.productType.message}</p>}
                    </div>
                  )}

                  {/* 3. Quantity & Preferences */}
                  <div className="grid gap-6 sm:grid-cols-2 border-t pt-6">
                    <Field label="How many units do you need?" htmlFor="q-quantity" error={errors.quantity?.message} required>
                      <div className="flex items-center gap-2">
                        <Button type="button" variant="outline" size="icon" aria-label="Decrease" onClick={() => setValue("quantity", Math.max(1, Number(values.quantity) - 1))}>
                          <Minus />
                        </Button>
                        <TextInput id="q-quantity" type="number" min={1} max={100} className="w-24 text-center font-bold" {...register("quantity")} />
                        <Button type="button" variant="outline" size="icon" aria-label="Increase" onClick={() => setValue("quantity", Math.min(100, Number(values.quantity) + 1))}>
                          <Plus />
                        </Button>
                      </div>
                    </Field>

                    <Field label="Preferred timeframe" htmlFor="q-timeframe">
                      <SelectInput id="q-timeframe" {...register("timeframe")}>
                        <option value="">Select timeframe…</option>
                        {TIMEFRAMES.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </SelectInput>
                    </Field>
                  </div>

                  {/* Styles & Colours (if available) */}
                  {styleOptions.length > 0 && (
                    <div className="border-t pt-6">
                      <label className="text-sm font-semibold">Preferred style (optional)</label>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {[...styleOptions, "Undecided"].map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setValue("style", s)}
                            aria-pressed={values.style === s}
                            className={cn("rounded-full border-2 px-3.5 py-1.5 text-xs font-medium transition-colors", values.style === s ? "border-primary bg-accent text-accent-foreground" : "hover:border-foreground/30")}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="border-t pt-6">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold">Preferred colour (optional)</label>
                      {values.colour && <span className="text-xs font-semibold text-primary">{values.colour}</span>}
                    </div>

                    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Two-colour / dual shades</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {DUAL_COLOURS.slice(0, 8).map((d) => (
                        <button
                          type="button"
                          key={d.name}
                          onClick={() => setValue("colour", `${d.name} (Dual)`)}
                          aria-pressed={values.colour === `${d.name} (Dual)`}
                          className={cn(
                            "flex items-center gap-2 rounded-lg border p-2 text-left transition-all",
                            values.colour === `${d.name} (Dual)` ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-foreground/30"
                          )}
                        >
                          <span
                            className="h-7 w-7 shrink-0 rounded-full border shadow-sm"
                            style={{ background: `linear-gradient(135deg, ${d.hex} 50%, ${d.secondaryHex} 50%)` }}
                          />
                          <span className="truncate text-xs font-medium">{d.name}</span>
                        </button>
                      ))}
                    </div>

                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Single colours</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {COLOUR_OPTIONS.map((c) => (
                        <button
                          type="button"
                          key={c.name}
                          title={c.name}
                          onClick={() => setValue("colour", c.name)}
                          aria-pressed={values.colour === c.name}
                          className={cn(
                            "h-9 w-9 rounded-full border-2 transition-all",
                            values.colour === c.name ? "border-primary ring-4 ring-primary/20" : "border-border hover:scale-105"
                          )}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Your Details & Property */}
              {step === 1 && (
                <div className="space-y-8">
                  {/* Visualiser banner confirmation */}
                  {values.configuration && (
                    <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 p-3.5 text-sm">
                      <div className="flex items-center gap-2.5">
                        <Sparkles className="h-4 w-4 shrink-0 text-primary" />
                        <div className="text-xs">
                          <span className="font-bold text-foreground">Attached design: </span>
                          <span className="text-muted-foreground">{values.productType} ({values.style || "Standard"} in {values.colour || "Standard"})</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => go(0)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0"
                      >
                        <Pencil className="h-3 w-3" /> Change
                      </button>
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Your contact details</h3>
                    <div className="mt-3 grid gap-5 sm:grid-cols-2">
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
                  </div>

                  <div className="border-t pt-6">
                    <Field label="What type of property is this for?" htmlFor="q-propertyType" error={errors.propertyType?.message} required>
                      <div role="radiogroup" aria-label="Property type" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {PROPERTY_TYPES.map((t) => (
                          <ChoiceCard key={t} selected={values.propertyType === t} onSelect={() => setValue("propertyType", t, { shouldValidate: true })} className="justify-center py-3.5 text-center text-xs font-semibold">
                            {t}
                          </ChoiceCard>
                        ))}
                      </div>
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 border-t pt-6">
                    <Field label="Approximate age of property (optional)" htmlFor="q-age">
                      <SelectInput id="q-age" {...register("propertyAge")}>
                        <option value="">Select age…</option>
                        {PROPERTY_AGES.map((a) => (
                          <option key={a}>{a}</option>
                        ))}
                      </SelectInput>
                    </Field>
                    <Field label="Property ownership (optional)" htmlFor="q-own">
                      <SelectInput id="q-own" {...register("ownership")}>
                        <option value="">Select ownership…</option>
                        {OWNERSHIP.map((a) => (
                          <option key={a}>{a}</option>
                        ))}
                      </SelectInput>
                    </Field>
                  </div>
                </div>
              )}

              {/* STEP 3: Property Location & Submit */}
              {step === 2 && (
                <div className="space-y-8">
                  {/* Summary recap */}
                  <div className="rounded-lg border bg-muted/40 p-4">
                    <div className="flex items-center justify-between pb-3 border-b">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Quote Summary</span>
                      <button type="button" onClick={() => go(0)} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                    </div>
                    <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                      <p><span className="text-muted-foreground">Product:</span> <strong className="text-foreground">{values.productType} × {values.quantity}</strong></p>
                      <p><span className="text-muted-foreground">Preferences:</span> <strong className="text-foreground">{[values.style, values.colour, values.timeframe].filter(Boolean).join(" · ") || "Standard"}</strong></p>
                      <p><span className="text-muted-foreground">Contact:</span> <strong className="text-foreground">{values.firstName} {values.lastName} ({values.phone})</strong></p>
                      <p><span className="text-muted-foreground">Property:</span> <strong className="text-foreground">{values.propertyType}</strong></p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Where should we carry out the survey?</h3>
                    <div className="mt-3 grid gap-5 sm:grid-cols-2">
                      <Field label="Street address" htmlFor="q-address" error={errors.address?.message} required className="sm:col-span-2">
                        <TextInput id="q-address" autoComplete="street-address" aria-invalid={!!errors.address} {...register("address")} />
                      </Field>
                      <Field label="City / Town" htmlFor="q-city" error={errors.city?.message} required>
                        <TextInput id="q-city" autoComplete="address-level2" aria-invalid={!!errors.city} {...register("city")} />
                      </Field>
                      <Field label="County / State" htmlFor="q-state" error={errors.state?.message} required>
                        <TextInput id="q-state" autoComplete="address-level1" aria-invalid={!!errors.state} {...register("state")} />
                      </Field>
                      <Field label="Postcode" htmlFor="q-postcode" error={errors.postcode?.message} required>
                        <TextInput id="q-postcode" autoComplete="postal-code" aria-invalid={!!errors.postcode} {...register("postcode")} />
                      </Field>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <Field label="Anything else we should know? (optional)" htmlFor="q-info" error={errors.additionalInfo?.message} hint="Sizes, access, parking, preferred survey times…">
                      <TextArea id="q-info" {...register("additionalInfo")} />
                    </Field>
                  </div>

                  <div className="space-y-3 border-t pt-6">
                    <ConsentCheckbox id="q-consent" error={errors.privacyConsent?.message} {...register("privacyConsent")}>
                      I agree to BERI Home Improvement contacting me about this quote and processing my details as described in the{" "}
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
                Continue <ArrowRight />
              </Button>
            ) : (
              <Button type="submit" size="lg" disabled={formState.isSubmitting}>
                {formState.isSubmitting && <Loader2 className="animate-spin" />} Submit Free Quote Request
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
