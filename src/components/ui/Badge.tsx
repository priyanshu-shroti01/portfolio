import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-surface-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-ink-muted transition-colors duration-200 group-hover:border-accent-violet/40 group-hover:text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
