import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { ANNOUNCEMENTS } from "@/data/site";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("bng-announce-hidden") === "1") setHidden(true);
    const t = setInterval(() => setIndex((i) => (i + 1) % ANNOUNCEMENTS.length), 5000);
    return () => clearInterval(t);
  }, []);

  if (hidden) return null;

  return (
    <div className="relative bg-ink text-ink-foreground">
      <div className="container-site flex h-9 items-center justify-center text-xs font-medium tracking-wide sm:text-[0.8rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 truncate pr-8"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-bright" aria-hidden />
            <span className="truncate">{ANNOUNCEMENTS[index]}</span>
            <Link to="/quote" className="hidden shrink-0 underline underline-offset-4 hover:text-primary-bright sm:inline">
              Get a quote
            </Link>
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => {
            sessionStorage.setItem("bng-announce-hidden", "1");
            setHidden(true);
          }}
          className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-sm text-ink-muted hover:text-ink-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
