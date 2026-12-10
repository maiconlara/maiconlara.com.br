import Link from "next/link";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "./logo";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

export function Footer({ dict, locale }: FooterProps) {
  const year = new Date().getFullYear();
  const footer = dict.footer;
  const nav = dict.header.nav;

  const navLinks = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/about/stack`, label: dict.metadata.pages.stack },
    { href: `/${locale}/projects`, label: nav.projects },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  const contactLinks = [
    { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL, external: false },
    ...SOCIAL_LINKS.map((social) => ({
      href: social.href,
      label: social.label,
      external: true,
    })),
  ];

  return (
    <footer className="surface-dark bg-page">
      <div className="container flex flex-col gap-14 py-16 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-4">
            <Link
              href={`/${locale}`}
              aria-label={dict.header.logoLabel}
              className="w-fit transition-ui hover:opacity-60"
            >
              <Logo />
            </Link>
            <p className="max-w-sm text-small text-fg-muted">{footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={`/${locale}/contact`} size="sm">
              {dict.header.cta}
            </ButtonLink>
            <ul aria-label={footer.socialLabel} className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-fg transition-ui hover:opacity-60"
                  >
                    <social.icon className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:w-2/3">
          <nav aria-labelledby="footer-nav-heading" className="flex flex-col gap-4">
            <p id="footer-nav-heading" className="eyebrow text-fg-muted">
              {footer.navHeading}
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-small text-fg transition-ui hover:opacity-60">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <p className="eyebrow text-fg-muted">{footer.contactHeading}</p>
            <ul className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="break-all text-small text-fg transition-ui hover:opacity-60"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-small text-fg-muted">
            © {year} Maicon Lara. {footer.rights}
          </p>
          <Link
            href={`/${locale}/start`}
            className="eyebrow inline-flex w-fit items-center gap-2 text-fg-muted transition-ui hover:text-fg"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            {footer.coding}
          </Link>
        </div>
      </div>
    </footer>
  );
}
