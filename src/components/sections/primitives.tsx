import { Link } from "@tanstack/react-router";
import { motion, type HTMLMotionProps } from "framer-motion";
import { ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Reveal({ className, delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className={cn("eyebrow", tone === "dark" && "eyebrow-light")}>{eyebrow}</p>}
        <h2 className="mt-3 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">{title}</h2>
        {description && (
          <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", tone === "dark" ? "text-ink-muted" : "text-muted-foreground")}>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn("h-4 w-4", i <= Math.round(rating) ? "fill-rating text-rating" : "fill-border text-border")}
          aria-hidden
        />
      ))}
    </span>
  );
}

export type Crumb = { label: string; to?: string; params?: Record<string, string> };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-1 text-xs font-medium", tone === "dark" ? "text-ink-muted" : "text-muted-foreground")}>
        <li>
          <Link to="/" className={tone === "dark" ? "hover:text-ink-foreground" : "hover:text-foreground"}>
            Home
          </Link>
        </li>
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight className="h-3 w-3" aria-hidden />
            {c.to ? (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <Link to={c.to as any} params={c.params as any} className={tone === "dark" ? "hover:text-ink-foreground" : "hover:text-foreground"}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-ink-foreground" : "text-foreground"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function DemoBadge({ children = "Demo content", className }: { children?: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-primary/30 bg-accent px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-accent-foreground", className)}>
      {children}
    </span>
  );
}
