"use client";

import Link from "next/link";
import { RiArrowRightUpLine } from "@remixicon/react";

import { Reveal } from "@/components/ui/reveal";
import { DELIVERED_PROJECTS, type DeliveredProject } from "@/lib/delivered-projects";
import { interpolate, useDictionary, useLocale } from "@/i18n/dictionary-context";

type LiveSiteProject = DeliveredProject & { homepage: string };

const liveSiteProjects = DELIVERED_PROJECTS.filter(
  (project): project is LiveSiteProject => project.homepage !== null,
).slice(0, 2);

interface CareerEntry {
  title: string;
  detail?: string;
  period: string;
  isCurrent?: boolean;
}

export const CareerItems = () => {
  const dict = useDictionary();
  const locale = useLocale();
  const t = dict.about.timeline;
  const copy = dict.home;

  const careerEntries: CareerEntry[] = [
    { title: "stays.net", detail: t.stays.role, period: t.stays.period, isCurrent: true },
    { title: t.node.title, detail: t.node.role, period: t.node.period, isCurrent: true },
    { title: "Analítica S/A", detail: t.analitica.role, period: t.analitica.period },
    {
      title: "Belogic",
      detail: t.belogicMid.role,
      period: `${t.belogicJunior.period.split(" - ")[0]} - ${t.belogicMid.period.split(" - ")[1]}`,
    },
    { title: t.adamRobo.title, detail: t.adamRobo.role, period: t.adamRobo.period },
    { title: "UFPR", detail: `${t.ufpr.title} · ${t.ufpr.role}`, period: t.ufpr.period },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2 md:gap-6">
      <Reveal className="md:col-span-2 md:row-span-2">
        <Link
          href={`/${locale}/about`}
          className="flex h-full flex-col gap-8 rounded-card bg-subtle p-6 transition-ui hover:opacity-85 md:p-8"
        >
          <h3 className="h3">{copy.career.careerTitle}</h3>

          <ol className="flex flex-col">
            {careerEntries.map((entry) => (
              <li
                key={entry.title}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-t border-line py-4"
              >
                <span className="flex flex-wrap items-center gap-2 font-display text-regular font-medium md:text-medium">
                  {entry.title}
                  {entry.isCurrent ? (
                    <span className="eyebrow rounded-pill bg-chip px-2 py-0.5 text-chip-ink">
                      {dict.about.current}
                    </span>
                  ) : null}
                </span>
                <span className="whitespace-nowrap font-mono text-tiny tabular-nums text-fg-muted">
                  {entry.period}
                </span>
                {entry.detail ? (
                  <span className="col-span-2 text-small text-fg-muted">{entry.detail}</span>
                ) : null}
              </li>
            ))}
          </ol>

          <span className="mt-auto inline-flex items-center gap-2 font-medium text-link">
            {copy.career.cta}
            <RiArrowRightUpLine className="size-5" aria-hidden="true" />
          </span>
        </Link>
      </Reveal>

      {liveSiteProjects.map((project, index) => {
        const projectName = dict.projects.delivered.items[project.key].name;

        return (
          <Reveal key={project.key} index={index + 1}>
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={interpolate(dict.projects.viewLive, { name: projectName })}
              className="flex h-full flex-col gap-4 rounded-card bg-subtle p-6 transition-ui hover:opacity-85 md:p-8"
            >
              <p className="eyebrow text-fg-muted">{dict.projects.clientWork}</p>
              <h3 className="h5 font-display">{projectName}</h3>
              <ul className="flex flex-wrap gap-2">
                {project.topics.slice(0, 3).map((topic) => (
                  <li
                    key={topic}
                    className="rounded-pill bg-chip px-2.5 py-1 text-tiny font-medium text-chip-ink"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 text-small font-medium text-link">
                {copy.projects.visit}
                <RiArrowRightUpLine className="size-4" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        );
      })}
    </div>
  );
};
