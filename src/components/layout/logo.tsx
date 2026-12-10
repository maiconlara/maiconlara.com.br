import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  stemClassName?: string;
  accentClassName?: string;
}

/**
 * The "M" mark: two stems joined by a V drawn on a 48-unit grid with 5.2-unit
 * strokes. The V carries the accent color, the stems follow the text color.
 */
export function BrandMark({
  className,
  stemClassName = "stroke-current",
  accentClassName = "stroke-link",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="8.4 7.4 31.2 33.2"
      className={cn("shrink-0", className)}
      fill="none"
      strokeWidth={5.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M11 10 L24 27 L37 10" className={accentClassName} />
      <path d="M11 38 V10" className={stemClassName} />
      <path d="M37 38 V10" className={stemClassName} />
    </svg>
  );
}

interface LogoProps {
  hasMark?: boolean;
}

export function Logo({ hasMark = true }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 font-display text-regular font-semibold text-fg md:text-medium">
      Maicon Lara
    </span>
  );
}
