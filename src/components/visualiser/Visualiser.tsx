import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bookmark, Check, RotateCcw, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { COLOURS, DUAL_COLOURS } from "@/data/products";
import { cn } from "@/lib/utils";
import { DEFAULT_CONFIG, useVisualiser, type VisualiserConfig } from "@/stores/visualiser-store";
import { ProductPreview } from "./ProductPreview";

export const VIS_CATEGORIES = [
  { id: "doors", label: "Front door", styles: ["Contemporary", "Traditional", "Cottage", "Georgian"] },
  { id: "windows", label: "Window", styles: ["Casement", "Flush casement", "Sliding sash", "Tilt & turn"] },
  { id: "garage-doors", label: "Garage door", styles: ["Ribbed sectional", "Smooth sectional", "Roller", "Panelled up-and-over"] },
] as const;

export const GLASS = [
  { name: "Clear", note: "Maximum light" },
  { name: "Obscure", note: "Privacy textured" },
  { name: "Georgian bar", note: "Traditional grid" },
  { name: "Tinted", note: "Solar control" },
];

export const HARDWARE = [
  { name: "Satin Chrome", hex: "#C9CDD2" },
  { name: "Matt Black", hex: "#1A1A1A" },
  { name: "Polished Gold", hex: "#C9A24A" },
  { name: "Antique Bronze", hex: "#6E4E33" },
];

const STEPS = ["Product", "Style", "Colour", "Glass & hardware", "Preview"];

export function Visualiser() {
  const { step, config, saved, setStep, update, reset, save, remove, load, sendToQuote } = useVisualiser();
  const navigate = useNavigate();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void Promise.resolve(useVisualiser.persist.rehydrate()).then(() => setHydrated(true));
  }, []);

  const cat = VIS_CATEGORIES.find((c) => c.id === config.category) ?? VIS_CATEGORIES[0];
  const cfg: VisualiserConfig = hydrated ? config : DEFAULT_CONFIG;

  const chooseCategory = (id: string) => {
    const c = VIS_CATEGORIES.find((x) => x.id === id)!;
    update({ category: id, style: c.styles[0] });
  };

  const requestQuote = () => {
    sendToQuote();
    navigate({ to: "/quote" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      {/* Preview */}
      <div className="lg:sticky lg:top-36 lg:self-start">
        <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-md border bg-secondary sm:aspect-[4/3] lg:aspect-[4/5]">
          <ProductPreview config={cfg} />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 text-xs">
            {[cat.label, cfg.style, cfg.colour, cfg.glass, cfg.hardware].map((t) => (
              <span key={t} className="rounded-full bg-background/90 px-3 py-1 font-medium shadow-card backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Illustration for guidance only. Exact colours and details are confirmed with physical samples at your survey.</p>
      </div>

      {/* Controls */}
      <div>
        <ol className="flex gap-1" aria-label="Visualiser steps">
          {STEPS.map((s, i) => (
            <li key={s} className="flex-1">
              <button type="button" onClick={() => setStep(i)} className="group w-full text-left" aria-current={i === step ? "step" : undefined}>
                <span className={cn("block h-1 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-border")} />
                <span className={cn("mt-2 hidden text-xs font-semibold sm:block", i === step ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
                  {i + 1}. {s}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-8 min-h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
              {step === 0 && (
                <StepBlock title="What would you like to design?">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {VIS_CATEGORIES.map((c) => (
                      <OptionTile key={c.id} selected={cfg.category === c.id} onClick={() => chooseCategory(c.id)}>
                        <span className="font-display font-bold">{c.label}</span>
                        <span className="text-xs text-muted-foreground">{c.styles.length} styles</span>
                      </OptionTile>
                    ))}
                  </div>
                </StepBlock>
              )}
              {step === 1 && (
                <StepBlock title={`Choose a ${cat.label.toLowerCase()} style`}>
                  <div className="grid grid-cols-2 gap-3">
                    {cat.styles.map((s) => (
                      <OptionTile key={s} selected={cfg.style === s} onClick={() => update({ style: s })}>
                        <div className="mx-auto h-28 w-full">
                          <ProductPreview config={{ ...cfg, style: s }} compact />
                        </div>
                        <span className="text-sm font-semibold">{s}</span>
                      </OptionTile>
                    ))}
                  </div>
                </StepBlock>
              )}
              {step === 2 && (
                <StepBlock title="Pick your colours">
                  <div className="flex gap-2 rounded-lg bg-muted p-1 text-sm font-semibold">
                    <button
                      type="button"
                      onClick={() => update({ isDualColour: true })}
                      className={cn(
                        "flex-1 rounded-md py-2 transition-all",
                        cfg.isDualColour ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      Two Colours / Dual Shade
                    </button>
                    <button
                      type="button"
                      onClick={() => update({ isDualColour: false })}
                      className={cn(
                        "flex-1 rounded-md py-2 transition-all",
                        !cfg.isDualColour ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      Single Colour
                    </button>
                  </div>

                  {cfg.isDualColour ? (
                    <div className="mt-6 space-y-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Dual shades (two colours)</p>
                          <span className="text-[11px] text-muted-foreground">Panel & Frame Duo</span>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {DUAL_COLOURS.map((d) => {
                            const isSelected =
                              cfg.isDualColour &&
                              cfg.colourHex === d.hex &&
                              cfg.secondaryColourHex === d.secondaryHex;
                            return (
                              <button
                                key={d.name}
                                type="button"
                                onClick={() =>
                                  update({
                                    isDualColour: true,
                                    colour: d.name.split(" & ")[0] ?? d.name,
                                    colourHex: d.hex,
                                    secondaryColour: d.secondaryName ?? "Pure White",
                                    secondaryColourHex: d.secondaryHex,
                                  })
                                }
                                className={cn(
                                  "group flex items-center gap-2.5 rounded-lg border-2 p-2.5 text-left transition-all",
                                  isSelected
                                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                                    : "border-border hover:border-primary/50"
                                )}
                              >
                                <span
                                  className="relative h-11 w-11 shrink-0 rounded-md border shadow-sm"
                                  style={{
                                    background: `linear-gradient(135deg, ${d.hex} 50%, ${d.secondaryHex} 50%)`,
                                  }}
                                >
                                  {isSelected && (
                                    <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                      <Check className="h-2.5 w-2.5" />
                                    </span>
                                  )}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-bold">{d.name}</p>
                                  <p className="truncate text-[10px] text-muted-foreground">Two-tone shade</p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="rounded-lg border bg-card p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Or choose your two colours</p>
                        <div className="mt-4 space-y-4">
                          <div>
                            <div className="flex justify-between text-xs font-semibold">
                              <span>Colour 1 (Sash / Door Slab / Panel)</span>
                              <span className="text-primary">{cfg.colour}</span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {Object.values(COLOURS).map((c) => (
                                <button
                                  key={c.name}
                                  type="button"
                                  title={c.name}
                                  onClick={() => update({ isDualColour: true, colour: c.name, colourHex: c.hex })}
                                  className={cn(
                                    "h-8 w-8 rounded-full border-2 transition-transform hover:scale-110",
                                    cfg.colour === c.name ? "border-primary ring-2 ring-primary/30" : "border-border"
                                  )}
                                  style={{ backgroundColor: c.hex }}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="border-t pt-3">
                            <div className="flex justify-between text-xs font-semibold">
                              <span>Colour 2 (Outer Frame / Surround)</span>
                              <span className="text-primary">{cfg.secondaryColour ?? "Pure White"}</span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {Object.values(COLOURS).map((c) => (
                                <button
                                  key={c.name}
                                  type="button"
                                  title={c.name}
                                  onClick={() =>
                                    update({
                                      isDualColour: true,
                                      secondaryColour: c.name,
                                      secondaryColourHex: c.hex,
                                    })
                                  }
                                  className={cn(
                                    "h-8 w-8 rounded-full border-2 transition-transform hover:scale-110",
                                    (cfg.secondaryColour ?? "Pure White") === c.name
                                      ? "border-primary ring-2 ring-primary/30"
                                      : "border-border"
                                  )}
                                  style={{ backgroundColor: c.hex }}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 rounded-md bg-muted/60 p-2.5">
                            <span
                              className="h-10 w-10 shrink-0 rounded-md border shadow-sm"
                              style={{
                                background: `linear-gradient(135deg, ${cfg.colourHex} 50%, ${cfg.secondaryColourHex ?? "#F7F7F5"} 50%)`,
                              }}
                            />
                            <div className="text-xs">
                              <p className="font-bold">Active two-colour combination</p>
                              <p className="text-muted-foreground">
                                {cfg.colour} + {cfg.secondaryColour ?? "Pure White"}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4">
                      {Object.values(COLOURS).map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => update({ isDualColour: false, colour: c.name, colourHex: c.hex })}
                          aria-pressed={!cfg.isDualColour && cfg.colour === c.name}
                          className="group flex flex-col items-center gap-2 text-center"
                        >
                          <span
                            className={cn(
                              "relative h-16 w-16 rounded-md border-2 transition-all",
                              !cfg.isDualColour && cfg.colour === c.name
                                ? "border-primary ring-4 ring-primary/20"
                                : "border-border group-hover:scale-105"
                            )}
                            style={{ backgroundColor: c.hex }}
                          >
                            {!cfg.isDualColour && cfg.colour === c.name && (
                              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <Check className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </span>
                          <span className="text-xs font-medium">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </StepBlock>
              )}
              {step === 3 && (
                <div className="space-y-8">
                  <StepBlock title="Glass">
                    <div className="grid grid-cols-2 gap-3">
                      {GLASS.map((g) => (
                        <OptionTile key={g.name} selected={cfg.glass === g.name} onClick={() => update({ glass: g.name })}>
                          <span className="text-sm font-semibold">{g.name}</span>
                          <span className="text-xs text-muted-foreground">{g.note}</span>
                        </OptionTile>
                      ))}
                    </div>
                  </StepBlock>
                  <StepBlock title="Hardware finish">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {HARDWARE.map((h) => (
                        <OptionTile key={h.name} selected={cfg.hardware === h.name} onClick={() => update({ hardware: h.name, hardwareHex: h.hex })}>
                          <span className="h-8 w-8 rounded-full border" style={{ backgroundColor: h.hex }} />
                          <span className="text-xs font-semibold">{h.name}</span>
                        </OptionTile>
                      ))}
                    </div>
                  </StepBlock>
                </div>
              )}
              {step === 4 && (
                <StepBlock title="Your design">
                  <dl className="divide-y rounded-md border">
                    {[
                      ["Product", cat.label],
                      ["Style", cfg.style],
                      ["Colour", cfg.isDualColour ? `${cfg.colour} & ${cfg.secondaryColour ?? "Pure White"} (Dual colour)` : cfg.colour],
                      ["Glass", cfg.glass],
                      ["Hardware", cfg.hardware],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between p-3.5 text-sm">
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button size="lg" onClick={requestQuote}>
                      <Send /> Request a quote for this design
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => {
                        save();
                        toast.success("Design saved on this device");
                      }}
                    >
                      <Bookmark /> Save design
                    </Button>
                  </div>
                </StepBlock>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <Button variant="ghost" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
            <ArrowLeft /> Back
          </Button>
          <Button variant="ghost" onClick={reset}>
            <RotateCcw /> Reset
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep(step + 1)}>
              Next <ArrowRight />
            </Button>
          ) : (
            <span className="w-20" />
          )}
        </div>

        {hydrated && saved.length > 0 && (
          <div className="mt-10">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider">Saved designs</h3>
            <ul className="mt-3 divide-y rounded-md border">
              {saved.map((s) => (
                <li key={s.id} className="flex items-center gap-3 p-3">
                  <span className="h-8 w-8 shrink-0 rounded-sm border" style={{ backgroundColor: s.colourHex }} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{VIS_CATEGORIES.find((c) => c.id === s.category)?.label} · {s.label}</p>
                    <p className="text-xs text-muted-foreground">{new Date(s.savedAt).toLocaleDateString("en-GB")}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => load(s.id)}>
                    Load
                  </Button>
                  <Button size="icon" variant="ghost" aria-label="Delete saved design" onClick={() => remove(s.id)}>
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function StepBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold">{title}</h2>
      {children}
    </div>
  );
}

function OptionTile({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 rounded-md border-2 bg-background p-4 text-center transition-all",
        selected ? "border-primary bg-accent/40" : "border-border hover:border-foreground/30",
      )}
    >
      {children}
    </button>
  );
}
