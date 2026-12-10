import type { Metadata } from "next";

import { AiWorkflow } from "@/components/about/ai-workflow";
import { Timeline } from "@/components/about/timeline";
import { CtaBlock } from "@/components/layout/cta-block";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { FEATURED_TECH } from "@/lib/tech-stack";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return { title: dict.metadata.pages.about };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHero
        eyebrow={dict.metadata.pages.about}
        title={dict.about.title}
        lead={dict.about.subtitle}
      />

      <section className="section-md">
        <div className="container">
          <Timeline copy={dict.about} />
        </div>
      </section>

      <AiWorkflow copy={dict.about.ai} />

      <section aria-labelledby="stack-teaser-title" className="py-20 md:py-28">
        <div className="container">
          <Reveal>
            <div className="surface-dark grid gap-10 rounded-feature bg-page p-8 text-fg md:p-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="flex max-w-2xl flex-col gap-5">
                <Eyebrow>{dict.metadata.pages.stack}</Eyebrow>
                <h2 id="stack-teaser-title" className="h2">
                  {dict.stack.title}
                </h2>
                <p className="body-md text-fg-muted">{dict.stack.subtitle}</p>
                <ul className="flex flex-wrap gap-2 pt-2">
                  {FEATURED_TECH.map((techName) => (
                    <li
                      key={techName}
                      className="rounded-pill border border-line px-3 py-1.5 font-mono text-tiny text-fg"
                    >
                      {techName}
                    </li>
                  ))}
                </ul>
              </div>
              <ButtonLink href={`/${locale}/about/stack`} size="lg">
                {dict.about.viewStack}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBlock copy={dict.cta} locale={locale as Locale} />
    </>
  );
}
