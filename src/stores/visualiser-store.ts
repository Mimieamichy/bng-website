import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type VisualiserConfig = {
  category: string; // "doors" | "windows" | "garage-doors"
  style: string;
  colour: string;
  colourHex: string;
  isDualColour?: boolean | undefined;
  secondaryColour?: string | undefined;
  secondaryColourHex?: string | undefined;
  glass: string;
  hardware: string;
  hardwareHex: string;
};

type SavedConfig = VisualiserConfig & { id: string; savedAt: string; label: string };

type State = {
  step: number;
  config: VisualiserConfig;
  saved: SavedConfig[];
  /** Configuration handed to the quote form. */
  pendingQuote: VisualiserConfig | null;
  setStep: (n: number) => void;
  update: (patch: Partial<VisualiserConfig>) => void;
  reset: () => void;
  save: () => SavedConfig;
  remove: (id: string) => void;
  load: (id: string) => void;
  sendToQuote: () => void;
  clearPendingQuote: () => void;
};

export const DEFAULT_CONFIG: VisualiserConfig = {
  category: "doors",
  style: "Contemporary",
  colour: "Heritage Crimson",
  colourHex: "#9D2741",
  isDualColour: false,
  secondaryColour: "Pure White",
  secondaryColourHex: "#F7F7F5",
  glass: "Clear",
  hardware: "Satin Chrome",
  hardwareHex: "#C9CDD2",
};

export const useVisualiser = create<State>()(
  persist(
    (set, get) => ({
      step: 0,
      config: DEFAULT_CONFIG,
      saved: [],
      pendingQuote: null,
      setStep: (step) => set({ step }),
      update: (patch) => set({ config: { ...get().config, ...patch } }),
      reset: () => set({ config: DEFAULT_CONFIG, step: 0 }),
      save: () => {
        const cfg = get().config;
        const entry: SavedConfig = {
          ...cfg,
          id: `${Date.now()}`,
          savedAt: new Date().toISOString(),
          label: cfg.isDualColour
            ? `${cfg.style} · ${cfg.colour} & ${cfg.secondaryColour}`
            : `${cfg.style} · ${cfg.colour}`,
        };
        set({ saved: [entry, ...get().saved].slice(0, 8) });
        return entry;
      },
      remove: (id) => set({ saved: get().saved.filter((s) => s.id !== id) }),
      load: (id) => {
        const found = get().saved.find((s) => s.id === id);
        if (found) {
          const { id: _id, savedAt: _s, label: _l, ...cfg } = found;
          set({ config: cfg, step: 4 });
        }
      },
      sendToQuote: () => set({ pendingQuote: get().config }),
      clearPendingQuote: () => set({ pendingQuote: null }),
    }),
    {
      name: "bng-visualiser",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
