import { cn } from "@/lib/utils";

export function SectionTag({
  children,
  className,
  index,
}: {
  children: React.ReactNode;
  className?: string;
  index?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-cyan", className)}>
      {index && <span className="text-smoke">{index}</span>}
      <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
      {children}
    </div>
  );
}
