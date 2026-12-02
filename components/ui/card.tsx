import { cn } from "@/lib/utils";

type CardProps = React.ComponentProps<"div"> & {
  /** Adds the hover elevation and border accent used on feature/dashboard cards */
  interactive?: boolean;
};

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      data-card=""
      className={cn(
        "rounded-xl border border-border bg-surface p-6 shadow-soft",
        interactive &&
          "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift",
        className,
      )}
      {...props}
    />
  );
}
