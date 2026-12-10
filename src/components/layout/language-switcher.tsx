"use client";

import { useRouter, usePathname } from "next/navigation";
import { useTransition } from "react";
import { RiArrowDownSLine } from "@remixicon/react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  locales,
  localeCountryCode,
  localeNames,
  isLocale,
  type Locale,
} from "@/i18n/config";
import { useDictionary, useLocale, interpolate } from "@/i18n/dictionary-context";
import { cn } from "@/lib/utils";
import { FlagIcon } from "./flag-icons";

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const dict = useDictionary();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (next: Locale) => {
    if (next === currentLocale) return;
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;

    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && isLocale(segments[0])) {
      segments[0] = next;
    } else {
      segments.unshift(next);
    }
    const nextPath = "/" + segments.join("/");

    startTransition(() => {
      router.replace(nextPath);
      router.refresh();
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={dict.header.language.label}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-3 font-mono text-tiny font-medium uppercase text-fg transition-ui hover:opacity-60",
          isPending && "opacity-60"
        )}
      >
        <FlagIcon
          country={localeCountryCode[currentLocale] as "BR" | "US" | "ES"}
          className="h-3.5 w-5 rounded-[2px]"
        />
        <span className="hidden sm:inline">{currentLocale.split("-")[0]}</span>
        <RiArrowDownSLine className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-[180px] rounded-card border-line bg-popover p-1.5 shadow-none"
      >
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onSelect={() => switchLocale(loc)}
            aria-label={interpolate(dict.header.language.switchTo, {
              language: localeNames[loc],
            })}
            className={cn(
              "cursor-pointer gap-3 rounded-[6px] px-2.5 py-2 text-small focus:bg-chip-hover focus:text-fg",
              loc === currentLocale && "bg-chip text-chip-ink focus:text-chip-ink"
            )}
          >
            <FlagIcon
              country={localeCountryCode[loc] as "BR" | "US" | "ES"}
              className="h-3.5 w-5 rounded-[2px]"
            />
            <span>{localeNames[loc]}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
