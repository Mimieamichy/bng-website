import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

export interface CookiePreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "bng_cookie_consent_v1";
const OPEN_EVENT = "bng:open-cookie-preferences";

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_EVENT));
  }
}

export function getCookieConsent(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CookiePreferences) : null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
  });

  useEffect(() => {
    setMounted(true);
    const existing = getCookieConsent();
    if (existing) {
      setPreferences(existing);
    } else {
      setShowBanner(true);
    }

    const handleOpen = () => setShowModal(true);
    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore local storage errors
    }
    setPreferences(prefs);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => {
    savePreferences({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleRejectNonEssential = () => {
    savePreferences({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveCustom = () => {
    savePreferences({
      ...preferences,
      updatedAt: new Date().toISOString(),
    });
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating Bottom Cookie Banner */}
      {showBanner && (
        <aside
          role="region"
          aria-label="Cookie consent banner"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl animate-in fade-in slide-in-from-bottom-5 duration-300 sm:bottom-6 sm:left-6 sm:right-6"
        >
          <div className="rounded-xl border border-border/70 bg-background/95 p-5 shadow-2xl backdrop-blur-md sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 lg:max-w-2xl">
                <div className="flex items-center gap-2 font-display text-base font-bold text-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Cookie className="h-4 w-4" />
                  </span>
                  We value your privacy
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  BERI Home Improvement uses essential cookies to keep our website secure and operational. With your consent, we
                  also use optional functional, analytics, and marketing cookies to enhance your experience. You can choose your
                  preferences below or manage them at any time. Read our{" "}
                  <Link to="/cookies" className="font-medium text-primary underline underline-offset-4 hover:text-primary-deep">
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="font-medium text-primary underline underline-offset-4 hover:text-primary-deep">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 lg:pt-0">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowModal(true)}
                  className="gap-1.5"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Preferences
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRejectNonEssential}
                >
                  Reject non-essential
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleAcceptAll}
                >
                  Accept all
                </Button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Preferences Dialog */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold font-display">
              <ShieldCheck className="h-5 w-5 text-primary" /> Cookie Preferences
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Select which categories of optional cookies you allow. You can change or withdraw your consent at any time.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Strictly Necessary */}
            <div className="flex items-start justify-between gap-4 rounded-lg border p-4 bg-secondary/30">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-sm text-foreground">Strictly Necessary Cookies</h4>
                  <span className="rounded bg-primary/10 px-2 py-0.5 text-[0.7rem] font-semibold text-primary">
                    Always Active
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Essential for the website to function properly, supporting security, navigation, quote requests, and core functionality. These do not require consent under UK privacy law.
                </p>
              </div>
              <Switch checked disabled aria-label="Strictly necessary cookies always enabled" />
            </div>

            {/* Functional */}
            <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Functional Cookies</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Remember your selections, preferences, and custom settings to provide an enhanced, more personalized browsing experience.
                </p>
              </div>
              <Switch
                checked={preferences.functional}
                onCheckedChange={(checked) =>
                  setPreferences((prev) => ({ ...prev, functional: checked }))
                }
                aria-label="Toggle functional cookies"
              />
            </div>

            {/* Analytics */}
            <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Analytics and Performance Cookies</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Help us understand how visitors interact with our website, which pages are visited, and how we can improve our services and site speed.
                </p>
              </div>
              <Switch
                checked={preferences.analytics}
                onCheckedChange={(checked) =>
                  setPreferences((prev) => ({ ...prev, analytics: checked }))
                }
                aria-label="Toggle analytics and performance cookies"
              />
            </div>

            {/* Marketing */}
            <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-foreground">Marketing and Advertising Cookies</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Used if introduced to measure advertising performance and help deliver relevant promotions and communications.
                </p>
              </div>
              <Switch
                checked={preferences.marketing}
                onCheckedChange={(checked) =>
                  setPreferences((prev) => ({ ...prev, marketing: checked }))
                }
                aria-label="Toggle marketing and advertising cookies"
              />
            </div>
          </div>

          <DialogFooter className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between sm:gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleRejectNonEssential}
            >
              Reject all non-essential
            </Button>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={handleSaveCustom}
              >
                Save preferences
              </Button>
              <Button
                type="button"
                onClick={handleAcceptAll}
              >
                Accept all
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

