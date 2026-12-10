import Link from "next/link";
import { RiArrowLeftLine } from "@remixicon/react";
import type { Metadata } from "next";

import { CodingCounter } from "@/components/start/coding-counter";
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
  return { title: dict.metadata.pages.start };
}

export default async function StartPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = await getDictionary(locale as Locale);

  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2">
          <div className="size-[34rem] rounded-full bg-brand/20 blur-[130px] motion-safe:animate-float sm:size-[44rem]" />
        </div>
        <div className="bg-grain absolute inset-0 opacity-[0.04] dark:opacity-[0.08]" />
      </div>

      <div className="container flex min-h-[calc(100dvh-4rem)] flex-col pb-16 pt-10 md:min-h-[calc(100dvh-5rem)] md:pb-24">
        <Link
          href={`/${locale}`}
          className="inline-flex w-fit items-center gap-2 text-small font-medium text-fg-muted transition-ui hover:text-fg"
        >
          <RiArrowLeftLine className="size-4" aria-hidden="true" />
          {dict.start.back}
        </Link>

        <div className="flex flex-1 items-center py-12">
          <CodingCounter />
        </div>
      </div>
    </div>
  );
}
