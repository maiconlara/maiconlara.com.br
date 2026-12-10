"use client";

import { RiHomeLine } from "@remixicon/react";

import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useDictionary, useLocale } from "@/i18n/dictionary-context";

export default function NotFound() {
  const dict = useDictionary();
  const locale = useLocale();

  return (
    <section className="container flex min-h-[calc(100dvh-4rem)] flex-col items-start justify-center gap-6 py-20 md:min-h-[calc(100dvh-5rem)]">
      <p
        aria-hidden="true"
        className="font-mono text-[clamp(6rem,22vw,13rem)] font-medium leading-none tracking-tight tabular-nums text-link"
      >
        404
      </p>
      <Eyebrow>{dict.notFound.eyebrow}</Eyebrow>
      <h1 className="h2">{dict.notFound.title}</h1>
      <p className="body-md max-w-xl text-fg-muted">{dict.notFound.description}</p>
      <ButtonLink href={`/${locale}`} icon={RiHomeLine}>
        {dict.notFound.backHome}
      </ButtonLink>
    </section>
  );
}
