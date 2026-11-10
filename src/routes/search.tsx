import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/sections/primitives";
import { searchSite, type SearchKind } from "@/lib/search";
import { cn } from "@/lib/utils";

type SearchParams = { q?: string | undefined };

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): SearchParams => {
    const q = s["q"];
    return { q: typeof q === "string" ? q.slice(0, 120) : undefined };
  },
  head: () => ({
    meta: [
      { title: "Search | BERI Home Improvement" },
      { name: "description", content: "Search BERI Home Improvement products, buying guides, support articles and inspiration projects." },
      { property: "og:title", content: "Search | BERI Home Improvement" },
      { property: "og:description", content: "Search products, guides, support and inspiration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
});

const KINDS: ("All" | SearchKind)[] = ["All", "Product", "Category", "Guide", "Support", "Inspiration"];

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [input, setInput] = useState(q);
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const all = useMemo(() => searchSite(q, 100), [q]);
  const results = kind === "All" ? all : all.filter((r) => r.kind === kind);

  return (
    <div className="container-site py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <h1 className="mt-6 text-4xl font-extrabold">{q ? `Results for “${q}”` : "Search"}</h1>
      <form
        role="search"
        className="mt-6 flex max-w-2xl gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          navigate({ search: { q: input.trim() || undefined } });
        }}
      >
        <label htmlFor="search-page" className="sr-only">
          Search
        </label>
        <div className="flex flex-1 items-center gap-2 rounded-md border px-3 focus-within:border-primary">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input id="search-page" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search products, guides, support…" className="h-12 flex-1 bg-transparent outline-none" />
        </div>
        <Button type="submit" size="lg">
          Search
        </Button>
      </form>

      {q && (
        <>
          <div className="mt-8 flex flex-wrap gap-2">
            {KINDS.map((k) => {
              const count = k === "All" ? all.length : all.filter((r) => r.kind === k).length;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  className={cn("rounded-full border px-4 py-1.5 text-sm font-medium", kind === k ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground/40")}
                >
                  {k} ({count})
                </button>
              );
            })}
          </div>
          <ul className="mt-8 divide-y border-y">
            {results.map((r) => (
              <li key={r.id}>
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                <Link {...(r.link as any)} className="group block py-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{r.kind}</span>
                  <p className="mt-1 text-lg font-bold group-hover:text-primary">{r.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
                </Link>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="mt-8 text-muted-foreground">
              No results found. Try another word, or{" "}
              <Link to="/contact" className="font-semibold text-primary">
                contact us
              </Link>{" "}
              and we’ll help.
            </p>
          )}
        </>
      )}
    </div>
  );
}
