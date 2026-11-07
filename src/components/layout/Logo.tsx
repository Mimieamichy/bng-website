import { Link } from "@tanstack/react-router";
import { LOGO_URL } from "@/lib/images";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, tile = false }: { className?: string; tile?: boolean }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.legalName} — home`}
      className={cn("inline-flex shrink-0 items-center", tile && "rounded-md bg-background p-2", className)}
    >
      <img src={LOGO_URL} alt={SITE.legalName} width={1254} height={1254} className="h-full w-auto" />
    </Link>
  );
}
