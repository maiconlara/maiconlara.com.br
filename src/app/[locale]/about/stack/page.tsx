import type { Metadata } from "next";

import { CtaBlock } from "@/components/layout/cta-block";
import { PageHero } from "@/components/layout/page-hero";
import { TechCategories } from "@/components/stack/tech-categories";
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
  return { title: dict.metadata.pages.stack };
}

export default async function StackPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHero
        eyebrow={dict.metadata.pages.stack}
        title={dict.stack.title}
        lead={dict.stack.subtitle}
        back={{ href: `/${locale}/about`, label: dict.stack.back }}
      />

      <section className="section-md">
        <div className="container">
          <TechCategories copy={dict.stack} />
        </div>
      </section>

      <CtaBlock copy={dict.cta} locale={locale as Locale} />
    </>
  );
}
