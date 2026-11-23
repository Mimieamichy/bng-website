import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { LOGO_URL } from "@/lib/images";
import bngLogo from "@/assets/bng-logo.png";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, tile = false }: { className?: string; tile?: boolean }) {
  const [src, setSrc] = useState<string>(LOGO_URL || bngLogo);

  return (
    <Link
      to="/"
      aria-label={`${SITE.legalName} — home`}
      className={cn("inline-flex shrink-0 items-center", tile && "rounded-md bg-background p-2", className)}
    >
      <img
        src={src}
        alt={SITE.legalName}
        width={1774}
        height={887}
        className="h-full w-auto object-contain"
        onError={() => {
          if (src !== "/bng-logo.PNG" && src !== "/beri-logo.png") {
            setSrc("/bng-logo.PNG");
          } else if (src !== "/beri-logo.png") {
            setSrc("/beri-logo.png");
          }
        }}
      />
    </Link>
  );
}
