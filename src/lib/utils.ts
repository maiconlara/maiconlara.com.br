import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["tiny", "small", "regular", "medium", "large"] }],
    },
  },
});

/**
 * Joins class names and resolves Tailwind conflicts.
 *
 * The project font sizes (`text-small`, `text-regular`, ...) are registered
 * so they are not mistaken for colors and dropped next to `text-black`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
