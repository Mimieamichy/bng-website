import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { getProductGroup, type Product } from "@/data/products";
import { img } from "@/lib/images";

export function ProductCard({ product, showGroup = false }: { product: Product; showGroup?: boolean }) {
  const groupInfo = showGroup ? getProductGroup(product.slug) : undefined;

  return (
    <Link
      to="/products/$category/$product"
      params={{ category: product.category, product: product.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-md border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={img(product.image)}
          alt={product.name}
          loading="lazy"
          width={1280}
          height={960}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-center justify-between gap-2">
          {groupInfo && (
            <span className="text-[0.68rem] font-bold uppercase tracking-wider text-primary">
              {groupInfo.group.name}
            </span>
          )}
          {product.shortName && product.shortName !== product.name && (
            <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[0.68rem] font-bold text-primary">
              {product.shortName}
            </span>
          )}
        </div>
        <h3 className="flex items-start justify-between gap-3 font-display text-lg font-bold">
          {product.name}
          <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {product.styles.slice(0, 3).map((s) => (
            <span key={s} className="rounded-sm bg-secondary px-2 py-0.5 text-[0.7rem] font-medium text-secondary-foreground">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function CategoryTile({
  label,
  image,
  link,
}: {
  label: string;
  image: string;
  link: { to: "/products/$category"; params: { category: string } } | { to: "/products/$category/$product"; params: { category: string; product: string } };
}) {
  return (
    <Link {...link} className="group relative block aspect-[4/5] overflow-hidden rounded-md bg-ink sm:aspect-[3/4]">
      <img
        src={image}
        alt={label}
        loading="lazy"
        className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-fade-up" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-ink-foreground">
        <span className="font-display text-base font-bold leading-tight sm:text-lg">{label}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-foreground/15 backdrop-blur transition-colors group-hover:bg-primary">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
