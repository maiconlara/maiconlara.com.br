"use client";

import { motion } from "framer-motion";
import { RiMapPinLine } from "@remixicon/react";

import { ButtonLink } from "@/components/ui/button-link";
import { useDictionary, useLocale } from "@/i18n/dictionary-context";
import { HeroStage } from "./hero-stage";

const EASE_OUT = [0.2, 0, 0, 1] as const;

const fadeUp = (order: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.08 * order, ease: EASE_OUT },
});

function Tech({ children }: { children: string }) {
  return <span className="font-medium text-fg">{children}</span>;
}

export function HeroSection() {
  const dict = useDictionary();
  const locale = useLocale();
  const hero = dict.hero;

  return (
    <section className="container grid gap-12 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-20">
      <div className="flex flex-col items-start gap-8 lg:col-span-7">
        <motion.div {...fadeUp(0)} className="flex flex-col gap-5">
          <h1 className="display">{dict.metadata.siteName}</h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="eyebrow inline-flex items-center gap-2.5 text-chip-ink">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-brand-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-600 dark:bg-brand" />
              </span>
              {hero.availability}
            </p>
            <p className="flex items-center gap-2 text-small text-fg-muted">
              <RiMapPinLine className="size-4 text-link" aria-hidden="true" />
              {hero.location}
            </p>
          </div>
        </motion.div>

        <motion.p {...fadeUp(1)} className="body-md max-w-xl text-fg-muted">
          <Tech>{hero.bioRole}</Tech> {hero.bioMiddle} <Tech>Next.js</Tech>,{" "}
          <Tech>TypeScript</Tech>, <Tech>React</Tech> {hero.bioAnd} <Tech>Node.js</Tech>
          {hero.bioAfter}
        </motion.p>

        <motion.div {...fadeUp(2)} className="flex flex-wrap gap-3">
          <ButtonLink href={`/${locale}/contact`} size="lg" icon={false}>
            {hero.ctaContact}
          </ButtonLink>
          <ButtonLink href={`/${locale}/projects`} variant="secondary" size="lg">
            {hero.ctaProjects}
          </ButtonLink>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
        className="lg:col-span-5"
      >
        <HeroStage />
      </motion.div>
    </section>
  );
}
