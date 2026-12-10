"use client";

import { useState } from "react";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";

import {
  Sheet,
  SheetClose,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonStyles } from "@/components/ui/button-link";
import { useDictionary, useLocale } from "@/i18n/dictionary-context";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export interface NavItem {
  href: string;
  label: string;
  isActive: boolean;
}

interface MobileNavProps {
  items: NavItem[];
}

const roundButtonStyles =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-ui hover:opacity-60";

export function MobileNav({ items }: MobileNavProps) {
  const dict = useDictionary();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger aria-label={dict.header.menu.open} className={roundButtonStyles}>
        <RiMenuLine className="size-5" aria-hidden="true" />
      </SheetTrigger>

      <SheetPortal>
        <SheetOverlay className="bg-ink-950/60" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-page text-fg data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm sm:border-l sm:border-line"
        >
          <SheetTitle className="sr-only">{dict.header.menu.open}</SheetTitle>

          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <SheetClose asChild>
              <Link href={`/${locale}`} aria-label={dict.header.logoLabel}>
                <Logo />
              </Link>
            </SheetClose>
            <SheetClose aria-label={dict.header.menu.close} className={roundButtonStyles}>
              <RiCloseLine className="size-5" aria-hidden="true" />
            </SheetClose>
          </div>

          <nav className="flex flex-1 flex-col justify-between gap-10 overflow-y-auto px-5 py-10">
            <ul className="flex flex-col gap-2">
              {items.map((item) => (
                <li key={item.href}>
                  <SheetClose asChild>
                    <Link
                      href={item.href}
                      aria-current={item.isActive ? "page" : undefined}
                      className={cn(
                        "h3 flex items-center gap-3 py-2 transition-ui hover:opacity-60",
                        item.isActive ? "text-fg" : "text-fg-muted",
                      )}
                    >
                      {item.isActive ? (
                        <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                      ) : null}
                      {item.label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>

            <SheetClose asChild>
              <Link href={`/${locale}/contact`} className={buttonStyles("primary", "lg", true)}>
                {dict.header.cta}
              </Link>
            </SheetClose>
          </nav>
        </DialogPrimitive.Content>
      </SheetPortal>
    </Sheet>
  );
}
