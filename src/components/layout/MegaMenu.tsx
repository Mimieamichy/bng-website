import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { getProductsByCategory, type CategorySlug } from "@/data/products";

/**
 * Simple, clean dropdown for navbar categories.
 * Contains only the material types. No view all, no extras.
 */
export function CategoryDropdown({
  categorySlug,
  onNavigate,
}: {
  categorySlug: CategorySlug;
  categoryName?: string;
  onNavigate: () => void;
}) {
  const products = getProductsByCategory(categorySlug);

  return (
    <div className="w-56 rounded-lg border border-border bg-popover p-1.5 shadow-lg">
      <ul className="space-y-0.5">
        {products.map((p) => (
          <li key={p.slug}>
            <Link
              to="/products/$category/$product"
              params={{ category: categorySlug, product: p.slug }}
              onClick={onNavigate}
              className="group flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <span>{p.name}</span>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
