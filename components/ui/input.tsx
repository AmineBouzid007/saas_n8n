import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-border-strong bg-surface px-3.5 text-base text-foreground placeholder:text-muted-foreground/70",
        "transition-[border-color,box-shadow] duration-200 hover:border-foreground/40",
        "focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_rgb(255_83_34/0.18)] focus-visible:outline-none",
        "aria-[invalid=true]:border-red-600 aria-[invalid=true]:shadow-none",
        "disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
