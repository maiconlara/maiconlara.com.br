"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";
import { useDictionary, useLocale } from "@/i18n/dictionary-context";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { MobileNav, type NavItem } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const pathname = usePathname();
  const dict = useDictionary();
  const locale = useLocale();
  const localePrefix = `/${locale}`;

  const buildNavItem = (path: string, label: string): NavItem => {
    const href = `${localePrefix}${path}`;
    const isActive = pathname === href || (path !== "" && Boolean(pathname?.startsWith(href)));
    return { href, label, isActive };
  };

  const desktopItems = [
    buildNavItem("", dict.header.nav.home),
    buildNavItem("/about", dict.header.nav.about),
    buildNavItem("/projects", dict.header.nav.projects),
  ];
  const mobileItems = [...desktopItems, buildNavItem("/contact", dict.header.nav.contact)];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-page">
      <div className="container flex h-16 items-center justify-between gap-6 md:h-20">
        <Link
          href={localePrefix}
          aria-label={dict.header.logoLabel}
          className="transition-ui hover:opacity-60"
        >
          <Logo />
        </Link>

        <nav aria-label={dict.footer.navHeading} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {desktopItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 text-small font-medium transition-ui hover:opacity-60",
                    item.isActive ? "text-fg" : "text-fg-muted",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full bg-brand transition-ui",
                      item.isActive ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <span className="ml-1 hidden lg:inline-flex">
            <ButtonLink href={`${localePrefix}/contact`} size="sm" icon={false}>
              {dict.header.cta}
            </ButtonLink>
          </span>
          <span className="lg:hidden">
            <MobileNav items={mobileItems} />
          </span>
        </div>
      </div>
    </header>
  );
}
