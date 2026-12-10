import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CONTACT_EMAIL } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { BrandMark } from "./logo";

interface CtaBlockProps {
  copy: Dictionary["cta"];
  locale: Locale;
}

export function CtaBlock({ copy, locale }: CtaBlockProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className="surface-brand relative isolate overflow-hidden bg-page section-lg"
    >
      <BrandMark
        className="pointer-events-none absolute -right-16 top-1/2 -z-10 hidden h-[34rem] w-auto -translate-y-1/2 md:block"
        stemClassName="stroke-brand-400/70"
        accentClassName="stroke-brand-400"
      />

      <div className="container flex flex-col items-start gap-8">
        <div className="flex max-w-3xl flex-col gap-6">
          <Eyebrow className="text-fg">{copy.eyebrow}</Eyebrow>
          <h2 id="cta-title" className="h2">
            {copy.title}
          </h2>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="h3 w-fit break-all underline decoration-fg/25 decoration-2 underline-offset-[0.2em] transition-ui hover:decoration-fg"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="body-md text-fg-muted">{copy.description}</p>
        </div>

        <ButtonLink href={`/${locale}/contact`} variant="secondary" size="lg">
          {copy.button}
        </ButtonLink>
      </div>
    </section>
  );
}
