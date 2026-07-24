"use client";

import { useEffect, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

import {
  interpolate,
  useDictionary,
  useLocale,
} from "@/i18n/dictionary-context";

// Memória: "Desde 14 de fevereiro de 2022, às 19h" - foi quando comecei a programar.
// (Horário de Brasília, UTC-3, sem horário de verão desde 2019.)
const CODING_START = new Date("2022-02-14T19:00:00-03:00");
const BRASILIA_OFFSET_MS = 3 * 60 * 60 * 1000;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface Elapsed {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

function getElapsed(now: Date): Elapsed {
  // Converte ambos os instantes para o relógio de Brasília e compara com getters UTC,
  // para que a contagem seja a mesma em qualquer fuso do visitante
  const start = new Date(CODING_START.getTime() - BRASILIA_OFFSET_MS);
  const current = new Date(now.getTime() - BRASILIA_OFFSET_MS);

  let years = current.getUTCFullYear() - start.getUTCFullYear();
  let months = current.getUTCMonth() - start.getUTCMonth();
  let days = current.getUTCDate() - start.getUTCDate();

  const startSeconds =
    start.getUTCHours() * 3600 +
    start.getUTCMinutes() * 60 +
    start.getUTCSeconds();
  const currentSeconds =
    current.getUTCHours() * 3600 +
    current.getUTCMinutes() * 60 +
    current.getUTCSeconds();

  if (currentSeconds < startSeconds) days -= 1;
  if (days < 0) {
    days += new Date(
      Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), 0)
    ).getUTCDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.max(
    0,
    Math.floor((now.getTime() - CODING_START.getTime()) / MS_PER_DAY)
  );

  return { years, months, days, totalDays };
}

interface CounterStatProps {
  value: number;
  label: string;
  index: number;
  reduceMotion: boolean;
}

const CounterStat = ({
  value,
  label,
  index,
  reduceMotion,
}: CounterStatProps) => {
  const count = useMotionValue(0);
  // Zero-padded para um visual de contador/relógio e largura estável (tabular-nums)
  const display = useTransform(count, (v) =>
    Math.round(v).toString().padStart(2, "0")
  );

  useEffect(() => {
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, {
      duration: 1.2,
      delay: 0.35 + index * 0.12,
      ease: EASE_OUT_EXPO,
    });
    return () => controls.stop();
  }, [count, value, index, reduceMotion]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.35 + index * 0.12,
        ease: EASE_OUT_EXPO,
      }}
      className="flex flex-col items-start"
    >
      <motion.span className="font-mono font-medium tabular-nums leading-[0.85] tracking-tight text-foreground text-[3.25rem] min-[420px]:text-6xl sm:text-7xl md:text-8xl">
        {display}
      </motion.span>
      <span className="mt-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:mt-4 sm:text-sm">
        {label}
      </span>
    </motion.div>
  );
};

export const CodingCounter = () => {
  const dict = useDictionary();
  const locale = useLocale();
  const t = dict.start;
  const reduceMotion = useReducedMotion() ?? false;
  const [elapsed, setElapsed] = useState<Elapsed | null>(null);

  useEffect(() => {
    const update = () => setElapsed(getElapsed(new Date()));
    update();
    const interval = setInterval(update, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const rows = [
    { value: elapsed?.years ?? 0, labels: t.units.years },
    { value: elapsed?.months ?? 0, labels: t.units.months },
    { value: elapsed?.days ?? 0, labels: t.units.days },
  ];

  // Data fixa em Brasília, formatada por locale — determinística no SSR e no cliente
  const startDate = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(CODING_START);

  const totalDaysText = elapsed
    ? new Intl.NumberFormat(locale).format(elapsed.totalDays)
    : null;

  const metaDelay = reduceMotion ? 0 : 0.35 + rows.length * 0.12 + 0.15;

  return (
    <section className="w-full max-w-3xl">
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        className="mb-8 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-sm md:mb-10"
      >
        <span aria-hidden className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        {t.title}
      </motion.h1>

      {elapsed && (
        <p className="sr-only">
          {`${t.title} ${elapsed.years} ${
            elapsed.years === 1 ? t.units.years.one : t.units.years.other
          }, ${elapsed.months} ${
            elapsed.months === 1 ? t.units.months.one : t.units.months.other
          }, ${elapsed.days} ${
            elapsed.days === 1 ? t.units.days.one : t.units.days.other
          }.`}
        </p>
      )}

      <div aria-hidden className="flex items-end gap-6 sm:gap-10 md:gap-14">
        {rows.map((row, index) => (
          <CounterStat
            key={row.labels.other}
            value={row.value}
            label={row.value === 1 ? row.labels.one : row.labels.other}
            index={index}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: metaDelay, ease: EASE_OUT_EXPO }}
        className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground md:mt-14"
      >
        <span>{interpolate(t.since, { date: startDate })}</span>
        {totalDaysText && (
          <>
            <span aria-hidden className="h-1 w-1 rounded-full bg-border" />
            <span>
              <span className="font-mono tabular-nums text-foreground">
                {totalDaysText}
              </span>{" "}
              {t.totalLabel}
            </span>
          </>
        )}
      </motion.div>
    </section>
  );
};
