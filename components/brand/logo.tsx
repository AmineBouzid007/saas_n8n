import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "horizontal" = symbol + wordmark, "symbol" = mark only */
  variant?: "horizontal" | "symbol";
  /** "auto" follows the active theme; otherwise force a surface */
  tone?: "auto" | "light" | "dark";
  /** Rendered height in px */
  height?: number;
  className?: string;
};

const ASSETS = {
  horizontal: { light: "/brand/logo-primary.svg", dark: "/brand/logo-primary-dark.svg", ratio: 530 / 112 },
  symbol: { light: "/brand/symbol.svg", dark: "/brand/symbol-dark.svg", ratio: 100 / 112 },
} as const;

export function Logo({ variant = "horizontal", tone = "auto", height = 32, className }: LogoProps) {
  const a = ASSETS[variant];
  const width = Math.round(height * a.ratio);
  const common = { width, height, unoptimized: true as const, priority: true };

  if (tone === "light") {
    return <Image src={a.light} alt="Startilo" {...common} className={className} />;
  }
  if (tone === "dark") {
    return <Image src={a.dark} alt="Startilo" {...common} className={className} />;
  }
  return (
    <span className={cn("inline-flex", className)}>
      <Image src={a.light} alt="Startilo" {...common} className="in-data-[theme=dark]:hidden" />
      <Image src={a.dark} alt="" aria-hidden {...common} className="hidden in-data-[theme=dark]:block" />
    </span>
  );
}
