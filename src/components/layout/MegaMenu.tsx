import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Palette, ShieldCheck, Sparkles } from "lucide-react";
import {
  CATEGORIES,
  getCategory,
  getCategoryGroups,
  getProductsByCategory,
  type CategorySlug,
  type Product,
} from "@/data/products";
import { img } from "@/lib/images";

/**
 * Visual product tile with the image on top and the exact name/label underneath.
 * Follows the Anglian Home Improvements category display pattern.
 */
function ProductTile({
  product,
  categorySlug,
  onNavigate,
}: {
  product: Product;
  categorySlug: CategorySlug;
  onNavigate: () => void;
}) {
  const label = product.shortName || product.name;

  return (
    <Link
      to="/products/$category/$product"
      params={{ category: categorySlug, product: product.slug }}
      onClick={onNavigate}
      className="group flex flex-col items-center rounded-lg border border-border/70 bg-card p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:bg-card hover:shadow-card"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-muted">
        <img
          src={img(product.image)}
          alt={label}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
        />
      </div>
      <span className="mt-2 block w-full truncate text-center text-xs font-bold text-foreground transition-colors group-hover:text-primary sm:text-[0.82rem]">
        {label}
      </span>
    </Link>
  );
}

export function CategoryMegaPanel({ slug, onNavigate }: { slug: CategorySlug; onNavigate: () => void }) {
  const category = getCategory(slug)!;
  const groups = getCategoryGroups(slug);

  const materialsGroup = groups.find((g) => g.id === "materials");
  const stylesGroup = groups.find((g) => g.id === "styles");
  const glazingGroup = groups.find((g) => g.id === "glazing");

  const entranceDoorsGroup = groups.find((g) => g.id === "entrance-doors");
  const patioDoorsGroup = groups.find((g) => g.id === "patio-garden-doors");

  const rooflineGroup = groups.find((g) => g.id === "roofline-drainage");
  const claddingGroup = groups.find((g) => g.id === "cladding");

  return (
    <div className="container-site grid grid-cols-12 gap-8 py-8">
      {/* Main product categories area */}
      <div className="col-span-12 space-y-6 lg:col-span-9 xl:col-span-10">
        {/* WINDOWS SPECIFIC ANGLIAN-STYLE LAYOUT */}
        {slug === "windows" && (
          <div className="space-y-6">
            {/* Row 1: Explore Materials (3 tiles) + Explore Glazing (2 tiles) -> 5 tiles across */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {materialsGroup && (
                <div className="md:col-span-7">
                  <div className="mb-3 flex items-center justify-between border-b pb-2">
                    <p className="font-display text-sm font-bold tracking-tight text-foreground">
                      {materialsGroup.name}
                    </p>
                    <span className="text-[0.72rem] text-muted-foreground">Thermally efficient & durable</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {materialsGroup.products.map((p) => (
                      <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                    ))}
                  </div>
                </div>
              )}

              {glazingGroup && (
                <div className="md:col-span-5">
                  <div className="mb-3 flex items-center justify-between border-b pb-2">
                    <p className="font-display text-sm font-bold tracking-tight text-foreground">
                      {glazingGroup.name}
                    </p>
                    <span className="text-[0.72rem] text-muted-foreground">A++ energy rated units</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {glazingGroup.products.map((p) => (
                      <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Row 2: Explore Styles (5 tiles: Casement, Flush Casement, Tilt & Turn, Bay & Bow, Sash-Effect) */}
            {stylesGroup && (
              <div>
                <div className="mb-3 flex items-center justify-between border-b pb-2">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {stylesGroup.name}
                  </p>
                  <span className="text-[0.72rem] text-muted-foreground">
                    Made to measure for every architectural style
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {stylesGroup.products.map((p) => (
                    <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOORS SPECIFIC ANGLIAN-STYLE LAYOUT */}
        {slug === "doors" && (
          <div className="space-y-6">
            {/* Row 1: Explore Materials (3 tiles) + Front & Back Doors (2 tiles) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {materialsGroup && (
                <div className="md:col-span-7">
                  <div className="mb-3 flex items-center justify-between border-b pb-2">
                    <p className="font-display text-sm font-bold tracking-tight text-foreground">
                      {materialsGroup.name}
                    </p>
                    <span className="text-[0.72rem] text-muted-foreground">High security & weather-sealed</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {materialsGroup.products.map((p) => (
                      <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                    ))}
                  </div>
                </div>
              )}

              {entranceDoorsGroup && (
                <div className="md:col-span-5">
                  <div className="mb-3 flex items-center justify-between border-b pb-2">
                    <p className="font-display text-sm font-bold tracking-tight text-foreground">
                      {entranceDoorsGroup.name}
                    </p>
                    <span className="text-[0.72rem] text-muted-foreground">Grand entrance designs</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {entranceDoorsGroup.products.map((p) => (
                      <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Row 2: Patio & Garden Doors (4 tiles: Bifold, French, Patio, Sliding) */}
            {patioDoorsGroup && (
              <div>
                <div className="mb-3 flex items-center justify-between border-b pb-2">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {patioDoorsGroup.name}
                  </p>
                  <span className="text-[0.72rem] text-muted-foreground">
                    Seamless indoor-outdoor garden living
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {patioDoorsGroup.products.map((p) => (
                    <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LIVING SPACES LAYOUT */}
        {slug === "living-spaces" && (
          <div className="space-y-6">
            {groups.map((group) => (
              <div key={group.id}>
                <div className="mb-3 flex items-center justify-between border-b pb-2">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {group.name}
                  </p>
                  <span className="text-[0.72rem] text-muted-foreground">{group.description}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {group.products.map((p) => (
                    <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            ))}

            {/* Highlights callout */}
            <div className="rounded-lg border bg-secondary/30 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-foreground/85">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" /> Full project management from foundations to finish
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-primary" /> Thermally efficient for year-round living
                </span>
              </div>
            </div>
          </div>
        )}

        {/* GARAGE DOORS LAYOUT */}
        {slug === "garage-doors" && (
          <div className="space-y-6">
            {groups.map((group) => (
              <div key={group.id}>
                <div className="mb-3 flex items-center justify-between border-b pb-2">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {group.name}
                  </p>
                  <span className="text-[0.72rem] text-muted-foreground">{group.description}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {group.products.map((p) => (
                    <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ROOFLINE & CLADDING LAYOUT */}
        {slug === "roofline-cladding" && (
          <div className="space-y-6">
            {rooflineGroup && (
              <div>
                <div className="mb-3 flex items-center justify-between border-b pb-2">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {rooflineGroup.name}
                  </p>
                  <span className="text-[0.72rem] text-muted-foreground">{rooflineGroup.description}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {rooflineGroup.products.map((p) => (
                    <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}

            {claddingGroup && (
              <div>
                <div className="mb-3 flex items-center justify-between border-b pb-2">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    {claddingGroup.name}
                  </p>
                  <span className="text-[0.72rem] text-muted-foreground">{claddingGroup.description}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {claddingGroup.products.map((p) => (
                    <ProductTile key={p.slug} product={p} categorySlug={slug} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category Promo / Action Card */}
      <div className="col-span-12 lg:col-span-3 xl:col-span-2">
        <div className="flex h-full flex-col justify-between rounded-lg border bg-secondary/30 p-4">
          <Link
            to="/products/$category"
            params={{ category: slug }}
            onClick={onNavigate}
            className="group block"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-md bg-muted">
              <img
                src={img(category.image)}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-display text-base font-bold text-foreground group-hover:text-primary">
              {category.name}
            </p>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {category.tagline}
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              View all {category.name.toLowerCase()} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <div className="mt-4 space-y-2 border-t pt-3 text-xs">
            <Link
              to="/visualiser"
              onClick={onNavigate}
              className="flex items-center gap-2 font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <Palette className="h-3.5 w-3.5 text-primary" /> Visualiser: design yours
            </Link>
            <Link
              to="/brochure"
              onClick={onNavigate}
              className="flex items-center gap-2 font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <FileText className="h-3.5 w-3.5 text-primary" /> Request a free brochure
            </Link>
            <Link
              to="/quote"
              search={{ category: slug }}
              onClick={onNavigate}
              className="flex items-center gap-2 font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <ArrowRight className="h-3.5 w-3.5 text-primary" /> Get a free quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AllProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="container-site grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {CATEGORIES.map((c) => {
        const groups = getCategoryGroups(c.slug);
        return (
          <div key={c.slug} className="space-y-3 rounded-lg border bg-card/40 p-3.5 transition-colors hover:bg-card">
            <Link to="/products/$category" params={{ category: c.slug }} onClick={onNavigate} className="group block">
              <div className="aspect-[4/3] overflow-hidden rounded-md bg-muted">
                <img
                  src={img(c.image)}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 font-display text-sm font-bold group-hover:text-primary">{c.name}</p>
            </Link>
            <div className="space-y-3 pt-1 text-xs">
              {groups.map((g) => (
                <div key={g.id}>
                  <p className="mb-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-primary">
                    {g.name}
                  </p>
                  <ul className="space-y-1">
                    {g.products.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to="/products/$category/$product"
                          params={{ category: c.slug, product: p.slug }}
                          onClick={onNavigate}
                          className="flex items-center gap-2 rounded p-1 text-foreground/85 transition-colors hover:bg-secondary hover:text-primary"
                        >
                          <div className="h-5 w-7 shrink-0 overflow-hidden rounded border bg-muted">
                            <img src={img(p.image)} alt="" className="h-full w-full object-cover" />
                          </div>
                          <span className="truncate font-medium">{p.shortName || p.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
