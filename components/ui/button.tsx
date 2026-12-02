import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "secondary" | "ghost" | "glass";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-foreground text-background hover:bg-steel border border-transparent",
  accent: "bg-accent text-accent-foreground hover:brightness-95 border border-transparent",
  secondary: "bg-transparent text-foreground border border-border-strong hover:border-accent hover:bg-surface",
  ghost: "bg-transparent text-foreground border border-transparent hover:bg-muted",
  glass: "btn-glass",
};
const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-12 px-6 text-base",
};

type Common = {
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges on hover */
  arrow?: boolean;
  loading?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = Common & Omit<React.ComponentProps<"button">, keyof Common>;
type LinkButtonProps = Common & { href: string } & Omit<React.ComponentProps<typeof Link>, keyof Common | "href">;

function classes({ variant = "primary", size = "md", className }: Common) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none",
    "transition-[transform,background-color,border-color,filter] duration-200 ease-out",
    "hover:-translate-y-px active:translate-y-0 active:scale-[0.99]",
    "disabled:pointer-events-none disabled:opacity-50 aria-busy:pointer-events-none",
    variants[variant],
    sizes[size],
    className,
  );
}

function Inner({ loading, arrow, children }: Pick<Common, "loading" | "arrow" | "children">) {
  return (
    <>
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      <span>{children}</span>
      {arrow && !loading && (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
      )}
    </>
  );
}

export function Button(props: ButtonProps) {
  const { variant, size, arrow, loading, className, children, disabled, type = "button", ...rest } = props;
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes({ variant, size, className, children })}
      {...rest}
    >
      <Inner loading={loading} arrow={arrow}>{children}</Inner>
    </button>
  );
}

export function LinkButton(props: LinkButtonProps) {
  const { variant, size, arrow, loading, className, children, href, ...rest } = props;
  return (
    <Link href={href} className={classes({ variant, size, className, children })} {...rest}>
      <Inner loading={loading} arrow={arrow}>{children}</Inner>
    </Link>
  );
}
