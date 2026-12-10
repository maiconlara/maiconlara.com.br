import { RiHomeLine } from "@remixicon/react";

import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fontVariables } from "@/lib/fonts";

import "./globals.css";

export default async function GlobalNotFound() {
  const dict = await getDictionary(defaultLocale);

  return (
    <html lang={defaultLocale} className={fontVariables}>
      <body>
        <main className="container flex min-h-dvh flex-col items-start justify-center gap-6 py-20">
          <p
            aria-hidden="true"
            className="font-mono text-[clamp(6rem,22vw,13rem)] font-medium leading-none tracking-tight tabular-nums text-link"
          >
            404
          </p>
          <Eyebrow>{dict.notFound.eyebrow}</Eyebrow>
          <h1 className="h2">{dict.notFound.title}</h1>
          <p className="body-md max-w-xl text-fg-muted">{dict.notFound.description}</p>
          <ButtonLink href={`/${defaultLocale}`} icon={RiHomeLine}>
            {dict.notFound.backHome}
          </ButtonLink>
        </main>
      </body>
    </html>
  );
}
