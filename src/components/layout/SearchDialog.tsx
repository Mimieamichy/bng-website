import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Command as CommandPrimitive } from "cmdk";
import { ArrowRight, BookOpen, Box, FolderOpen, Image as ImageIcon, LifeBuoy, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchSite, type SearchItem, type SearchKind } from "@/lib/search";

const ICONS: Record<SearchKind, typeof Box> = {
  Product: Box,
  Category: FolderOpen,
  Guide: BookOpen,
  Support: LifeBuoy,
  Inspiration: ImageIcon,
};

const SUGGESTIONS = ["Bifold doors", "Composite doors", "Triple glazing", "Orangery", "Guttering"];

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const results = useMemo(() => searchSite(query, 8), [query]);

  const go = (item: SearchItem) => {
    onOpenChange(false);
    setQuery("");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navigate(item.link as any);
  };

  const seeAll = () => {
    onOpenChange(false);
    navigate({ to: "/search", search: { q: query } });
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[12%] max-w-2xl translate-y-0 gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">Search the site</DialogTitle>
        <CommandPrimitive shouldFilter={false} className="flex flex-col">
          <div className="flex items-center gap-3 border-b px-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <CommandPrimitive.Input
              value={query}
              onValueChange={setQuery}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query.trim() && results.length === 0) seeAll();
              }}
              placeholder="Search products, guides, support…"
              className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>
          <CommandPrimitive.List className="max-h-[60vh] overflow-y-auto p-2">
            {!query.trim() && (
              <div className="p-3">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setQuery(s)}
                      className="rounded-full border px-3 py-1.5 text-sm hover:border-primary hover:text-primary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {query.trim() && results.length === 0 && (
              <CommandPrimitive.Empty className="p-6 text-center text-sm text-muted-foreground">
                No results for “{query}”. Try a different word.
              </CommandPrimitive.Empty>
            )}
            {results.map((item) => {
              const Icon = ICONS[item.kind];
              return (
                <CommandPrimitive.Item
                  key={item.id}
                  value={item.id}
                  onSelect={() => go(item)}
                  className="flex cursor-pointer items-start gap-3 rounded-md px-3 py-3 data-[selected=true]:bg-secondary"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{item.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <span className="ml-auto shrink-0 text-[0.7rem] uppercase tracking-wider text-muted-foreground">{item.kind}</span>
                </CommandPrimitive.Item>
              );
            })}
            {query.trim() && (
              <CommandPrimitive.Item
                value="__see-all"
                onSelect={seeAll}
                className="mt-1 flex cursor-pointer items-center justify-between rounded-md border-t px-3 py-3 text-sm font-semibold text-primary data-[selected=true]:bg-secondary"
              >
                See all results for “{query}” <ArrowRight className="h-4 w-4" />
              </CommandPrimitive.Item>
            )}
          </CommandPrimitive.List>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}
