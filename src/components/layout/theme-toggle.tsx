"use client";

import { useTheme } from "next-themes";
import { RiMoonLine, RiSunLine } from "@remixicon/react";

import { useDictionary } from "@/i18n/dictionary-context";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const dict = useDictionary();

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dict.header.theme.toggle}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-ui hover:opacity-60"
    >
      <RiMoonLine className="size-5 dark:hidden" aria-hidden="true" />
      <RiSunLine className="hidden size-5 dark:block" aria-hidden="true" />
    </button>
  );
}
