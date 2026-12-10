import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/HeroSection";
import { CareerItems } from "@/components/home/career-items";
import { CtaBlock } from "@/components/layout/cta-block";
import { Dashboard } from "@/components/ui/dashboard";
import { SectionHeader } from "@/components/ui/section-header";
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
  return { title: dict.metadata.defaultTitle };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionary(locale as Locale);
  const home = dict.home;

  return (
    <>
      <HeroSection />

      <section aria-labelledby="activity-title" className="section-md">
        <div className="container flex flex-col gap-12">
          <SectionHeader
            id="activity-title"
            index="01"
            eyebrow={home.activity.eyebrow}
            title={home.activity.title}
            lead={home.activity.lead}
            layout="split"
          />
          <Dashboard />
        </div>
      </section>

      <section aria-labelledby="career-title" className="surface-swap bg-page section-md">
        <div className="container flex flex-col gap-12">
          <SectionHeader
            id="career-title"
            index="02"
            eyebrow={home.career.eyebrow}
            title={home.career.title}
            lead={home.career.lead}
            cta={{ label: home.projects.cta, href: `/${locale}/projects` }}
            layout="split"
          />
          <CareerItems />
        </div>
      </section>

      <CtaBlock copy={dict.cta} locale={locale} />
    </>
  );
}
