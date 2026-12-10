import Link from "next/link";
import {
  RiArrowRightUpLine,
  type RemixiconComponentType,
} from "@remixicon/react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "strong" | "secondary" | "soft" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-pill border-2 border-transparent font-medium transition-ui active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-brand text-black hover:bg-brand-400",
  strong: "bg-brand-600 text-white hover:opacity-60",
  secondary: "border-fg text-fg hover:bg-fg hover:text-fg-inverse",
  soft: "bg-chip text-chip-ink hover:bg-chip-hover",
  ghost: "text-fg hover:opacity-60",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-small",
  md: "px-5 py-2.5 text-regular",
  lg: "px-7 py-3.5 text-regular",
};

/**
 * Builds the pill button classes shared by links and buttons.
 *
 * @param variant - Visual weight. `primary` is the pink fill with black text,
 *                  `strong` replaces it on light gray surfaces.
 * @param size - Padding and font size step.
 * @param block - Stretches the button to the full width of its container.
 * @returns The class list for the button.
 */
export function buttonStyles(
  variant: ButtonVariant,
  size: ButtonSize,
  block = false,
): string {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], block && "w-full");
}

export interface ButtonLinkProps {
  href: string;
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: RemixiconComponentType | false;
  block?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  block = false,
}: ButtonLinkProps) {
  const Icon = icon === false ? null : (icon ?? RiArrowRightUpLine);
  const className = buttonStyles(variant, size, block);
  const content = (
    <>
      {children}
      {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
    </>
  );

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
