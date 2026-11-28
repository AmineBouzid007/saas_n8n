import { cn } from "@/lib/utils";

export function EmptyState({ icon, title, children, className }: { icon: React.ReactNode; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center rounded-xl border border-dashed border-border-strong px-6 py-12 text-center", className)}>
      <span className="grid size-11 place-items-center rounded-full bg-muted text-muted-foreground">{icon}</span>
      <h3 className="mt-4 font-serif text-xl">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
