import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, FileText, Palette } from "lucide-react";
import { CATEGORIES, getCategory, getProductsByCategory, type CategorySlug } from "@/data/products";
import { getGuidesForCategory } from "@/data/articles";
import { img } from "@/lib/images";

export function CategoryMegaPanel({ slug, onNavigate }: { slug: CategorySlug; onNavigate: () => void }) {
  const category = getCategory(slug)!;
  const products = getProductsByCategory(slug);
  const popular = products.filter((p) => p.popular).slice(0, 3);
  const guides = getGuidesForCategory(slug, 2);

  return (
    <div className="container-site grid grid-cols-12 gap-8 py-8">
      <div className="col-span-3">
        <Link
          to="/products/$category"
          params={{ category: slug }}
          onClick={onNavigate}
          className="group block overflow-hidden rounded-md"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-md bg-muted">
            <img
              src={img(category.image)}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <p className="mt-4 font-display text-lg font-bold">{category.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{category.tagline}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            View all {category.name.toLowerCase()} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>

      <div className="col-span-3">
        <p className="eyebrow mb-4">Explore</p>
        <ul className="space-y-1">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                to="/products/$category/$product"
                params={{ category: slug, product: p.slug }}
                onClick={onNavigate}
                className="block rounded-sm py-1.5 text-[0.95rem] text-foreground/80 transition-colors hover:text-primary"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-3">
        <p className="eyebrow mb-4">Popular</p>
        <ul className="space-y-3">
          {popular.map((p) => (
            <li key={p.slug}>
              <Link
                to="/products/$category/$product"
                params={{ category: slug, product: p.slug }}
                onClick={onNavigate}
                className="group flex items-center gap-3"
              >
                <img src={img(p.image)} alt="" loading="lazy" className="h-14 w-16 shrink-0 rounded-sm object-cover" />
                <span>
                  <span className="block text-sm font-semibold group-hover:text-primary">{p.name}</span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">{p.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-3 space-y-6">
        <div>
          <p className="eyebrow mb-4">Guides</p>
          <ul className="space-y-2">
            {guides.map((a) => (
              <li key={a.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: a.slug }}
                  onClick={onNavigate}
                  className="flex items-start gap-2 text-sm text-foreground/80 hover:text-primary"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2 border-t pt-5">
          <Link to="/visualiser" onClick={onNavigate} className="flex items-center gap-2 text-sm font-semibold hover:text-primary">
            <Palette className="h-4 w-4 text-primary" /> Design yours in the visualiser
          </Link>
          <Link to="/brochure" onClick={onNavigate} className="flex items-center gap-2 text-sm font-semibold hover:text-primary">
            <FileText className="h-4 w-4 text-primary" /> Request a brochure
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AllProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="container-site grid grid-cols-5 gap-6 py-8">
      {CATEGORIES.map((c) => (
        <div key={c.slug}>
          <Link to="/products/$category" params={{ category: c.slug }} onClick={onNavigate} className="group block">
            <div className="aspect-[4/3] overflow-hidden rounded-md bg-muted">
              <img
                src={img(c.image)}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-display font-bold group-hover:text-primary">{c.name}</p>
          </Link>
          <ul className="mt-2 space-y-1">
            {getProductsByCategory(c.slug)
              .slice(0, 5)
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/products/$category/$product"
                    params={{ category: c.slug, product: p.slug }}
                    onClick={onNavigate}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
