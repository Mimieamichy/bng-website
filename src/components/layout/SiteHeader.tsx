import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, type CategorySlug } from "@/data/products";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { AnnouncementBar } from "./AnnouncementBar";
import { Logo } from "./Logo";
import { CategoryDropdown } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import { SearchDialog } from "./SearchDialog";
import { UTILITY_NAV } from "./nav";

export function SiteHeader() {
  const [activeDropdown, setActiveDropdown] = useState<CategorySlug | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setActiveDropdown(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const openDropdown = (slug: CategorySlug) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(slug);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  return (
    <>
      <AnnouncementBar />
      <header
        className={cn(
          "sticky top-0 z-40 border-b bg-background/95 backdrop-blur transition-shadow",
          scrolled && "shadow-card",
        )}
      >
        {/* Utility row */}
        <div className="hidden border-b lg:block">
          <div className="container-site flex h-9 items-center justify-end gap-6 text-[0.8rem]">
            {UTILITY_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <a href={SITE.phoneHref} className="flex items-center gap-1.5 font-semibold text-foreground hover:text-primary">
              <Phone className="h-3.5 w-3.5 text-primary" />
              {SITE.phone}
            </a>
          </div>
        </div>

        {/* Main row */}
        <div className="container-site flex h-[4.5rem] items-center gap-4 lg:h-20">
          <button
            type="button"
            className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-secondary lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Logo className="h-14 lg:h-[4.25rem]" />

          <nav className="ml-4 hidden flex-1 items-stretch lg:flex" aria-label="Main">
            <ul className="flex items-stretch gap-0.5 xl:gap-1">
              <li className="flex items-stretch">
                <Link
                  to="/"
                  className="relative flex h-full items-center gap-1 px-2.5 font-display text-[0.9rem] font-semibold text-foreground transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary xl:px-3"
                  activeProps={{ className: "text-primary after:scale-x-100" }}
                >
                  Home
                </Link>
              </li>
              {CATEGORIES.map((c) => (
                <li
                  key={c.slug}
                  className="relative flex items-stretch"
                  onMouseEnter={() => openDropdown(c.slug)}
                  onMouseLeave={scheduleClose}
                >
                  <Link
                    to="/products/$category"
                    params={{ category: c.slug }}
                    onClick={() => setActiveDropdown(null)}
                    className={cn(
                      "relative flex h-full items-center gap-1 px-2.5 font-display text-[0.9rem] font-semibold transition-colors xl:px-3 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-primary after:transition-transform",
                      activeDropdown === c.slug ? "text-primary after:scale-x-100" : "text-foreground hover:text-primary",
                    )}
                    activeProps={{ className: "after:scale-x-100" }}
                  >
                    <span>{c.name}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        activeDropdown === c.slug && "rotate-180 text-primary",
                      )}
                    />
                  </Link>

                  <AnimatePresence>
                    {activeDropdown === c.slug && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.12 }}
                        className="absolute left-0 top-full z-50 pt-1"
                        onMouseEnter={() => {
                          if (closeTimer.current) clearTimeout(closeTimer.current);
                        }}
                      >
                        <CategoryDropdown
                          categorySlug={c.slug}
                          categoryName={c.name}
                          onNavigate={() => setActiveDropdown(null)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Search className="h-[1.1rem] w-[1.1rem]" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden rounded border bg-secondary px-1.5 font-sans text-[0.65rem] xl:inline">⌘K</kbd>
            </button>
            <a
              href={SITE.phoneHref}
              aria-label={`Call ${SITE.phone}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-secondary lg:hidden"
            >
              <Phone className="h-[1.1rem] w-[1.1rem]" />
            </a>
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/quote">Get a Quote</Link>
            </Button>
          </div>
        </div>
      </header>



      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
