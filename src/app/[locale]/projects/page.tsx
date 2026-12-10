import type { Metadata } from "next";

import { CtaBlock } from "@/components/layout/cta-block";
import { PageHero } from "@/components/layout/page-hero";
import { Projects } from "@/components/projects/projects";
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
  return { title: dict.metadata.pages.projects };
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHero
        eyebrow={dict.metadata.pages.projects}
        title={dict.projects.title}
        lead={dict.projects.subtitle}
      />

      <section className="section-md">
        <div className="container">
          <Projects />
        </div>
      </section>

      <CtaBlock copy={dict.cta} locale={locale as Locale} />
    </>
  );
}
