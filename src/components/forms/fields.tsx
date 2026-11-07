import * as React from "react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string | undefined;
  hint?: string | undefined;
  required?: boolean | undefined;
  className?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
        {required && <span className="ml-0.5 text-primary">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full rounded-md border border-input bg-background px-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-destructive";

export const TextInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(inputBase, "h-12", className)} {...props} />,
);
TextInput.displayName = "TextInput";

export const TextArea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => <textarea ref={ref} className={cn(inputBase, "min-h-32 py-3", className)} {...props} />,
);
TextArea.displayName = "TextArea";

export const SelectInput = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select ref={ref} className={cn(inputBase, "h-12 appearance-none bg-[length:1rem] pr-10", className)} {...props}>
      {children}
    </select>
  ),
);
SelectInput.displayName = "SelectInput";

export function ConsentCheckbox({
  id,
  error,
  children,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input id={id} type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-primary" aria-invalid={!!error} {...props} />
        <span>{children}</span>
      </label>
      {error && (
        <p role="alert" className="mt-1 pl-7 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ChoiceCard({
  selected,
  onSelect,
  children,
  className,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "relative flex w-full items-center gap-3 rounded-md border-2 bg-background p-4 text-left transition-all",
        selected ? "border-primary bg-accent/50" : "border-border hover:border-foreground/30",
        className,
      )}
    >
      {children}
    </button>
  );
}
