import type { Metadata } from "next";

import { ContactChannels } from "@/components/contact/contact-channels";
import { PageHero } from "@/components/layout/page-hero";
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
  return { title: dict.metadata.pages.contact };
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHero
        eyebrow={dict.metadata.pages.contact}
        title={dict.contact.title}
        lead={dict.contact.subtitle}
      />

      <section className="section-md">
        <div className="container">
          <ContactChannels copy={dict.contact} />
        </div>
      </section>
    </>
  );
}
