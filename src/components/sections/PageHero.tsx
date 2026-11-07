import { motion } from "framer-motion";
import { Breadcrumbs, type Crumb } from "./primitives";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs,
  children,
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg";
}) {
  if (!image) {
    return (
      <section className="border-b bg-secondary">
        <div className={cn("container-site", size === "sm" ? "py-10 lg:py-14" : "py-14 lg:py-20")}>
          {crumbs && <Breadcrumbs items={crumbs} />}
          <div className="mt-6 max-w-3xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-5xl">{title}</h1>
            {description && <p className="mt-4 text-lg text-muted-foreground">{description}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className={cn("container-site flex flex-col justify-end", size === "lg" ? "min-h-[70vh] py-16 lg:py-24" : "min-h-[440px] py-14 lg:min-h-[520px] lg:py-20")}>
        {crumbs && <Breadcrumbs items={crumbs} tone="dark" />}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl"
        >
          {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          {description && <p className="mt-5 text-lg leading-relaxed text-ink-foreground/85">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
