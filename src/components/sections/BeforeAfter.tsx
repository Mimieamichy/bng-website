import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const setFromClientX = (x: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((x - rect.left) / rect.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-md bg-muted"
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => e.buttons === 1 && setFromClientX(e.clientX)}
    >
      <img src={after} alt={`${alt} — after`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${alt} — before`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      </div>
      <span className="absolute left-3 top-3 rounded-sm bg-ink/80 px-2 py-1 text-xs font-bold uppercase tracking-wider text-ink-foreground">Before</span>
      <span className="absolute right-3 top-3 rounded-sm bg-primary px-2 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-background" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground shadow-lift">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-x-0 bottom-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
