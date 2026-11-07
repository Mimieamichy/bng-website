import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { subscribeNewsletter } from "@/lib/leads.functions";
import { newsletterSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setState("error");
      setMessage(parsed.error.issues[0]?.message ?? "Enter a valid email address");
      return;
    }
    setState("loading");
    try {
      const res = await subscribe({ data: parsed.data });
      if (res.ok) {
        setState("done");
        setMessage(res.message ?? "Thanks for subscribing.");
        setEmail("");
      } else {
        setState("error");
        setMessage(res.error);
      }
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (state === "done") {
    return (
      <p className={cn("flex items-center gap-2 text-sm font-medium", tone === "dark" ? "text-ink-foreground" : "text-foreground")}>
        <CheckCircle2 className="h-5 w-5 text-success" /> {message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`newsletter-${tone}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-${tone}`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="Your email address"
          aria-invalid={state === "error"}
          className={cn(
            "h-12 flex-1 rounded-md border px-4 text-sm outline-none transition-colors focus:border-primary",
            tone === "dark"
              ? "border-ink-border bg-ink-soft text-ink-foreground placeholder:text-ink-muted"
              : "border-input bg-background",
          )}
        />
        <Button type="submit" size="lg" disabled={state === "loading"}>
          {state === "loading" && <Loader2 className="animate-spin" />} Subscribe
        </Button>
      </div>
      {state === "error" && <p className="mt-2 text-sm text-destructive">{message}</p>}
      <p className={cn("mt-2 text-xs", tone === "dark" ? "text-ink-muted" : "text-muted-foreground")}>
        By subscribing you agree to our privacy policy.
      </p>
    </form>
  );
}
