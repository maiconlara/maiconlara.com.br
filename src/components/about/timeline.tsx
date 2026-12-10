import Image, { type StaticImageData } from "next/image";

import stays from "@/assets/stays_net_logo.jpeg";
import nodeTecnologia from "@/assets/node_tecnologia.png";
import analitica from "@/assets/analitica.png";
import belogic from "@/assets/belogic.png";
import ufpr from "@/assets/ufpr.png";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface TimelineEntry {
  title: string;
  role: string;
  period: string;
  description: string;
  highlights?: string[];
  logo?: StaticImageData;
  hasFullBleedLogo?: boolean;
  isCurrent?: boolean;
}

interface TimelineProps {
  copy: Dictionary["about"];
}

/**
 * Builds the two-letter monogram shown when an entry has no logo.
 *
 * @param name - Company or institution name, e.g. "Adam Robo".
 * @returns The first letter of the first two words, uppercased, e.g. "AR".
 */
function getNameInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

export function Timeline({ copy }: TimelineProps) {
  const timelineCopy = copy.timeline;

  const entries: TimelineEntry[] = [
    { title: "stays.net", ...timelineCopy.stays, logo: stays, isCurrent: true },
    { ...timelineCopy.node, logo: nodeTecnologia, hasFullBleedLogo: true, isCurrent: true },
    { title: "Analítica S/A", ...timelineCopy.analitica, logo: analitica },
    { title: "Belogic", ...timelineCopy.belogicMid, logo: belogic },
    { ...timelineCopy.ufpr, logo: ufpr },
    { title: "Belogic", ...timelineCopy.belogicJunior, logo: belogic },
    { ...timelineCopy.adamRobo },
  ];

  return (
    <ol className="border-b border-line">
      {entries.map((entry, index) => (
        <li key={`${entry.title}-${entry.period}`} className="border-t border-line">
          <Reveal index={index}>
            <article className="grid gap-5 py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-12 md:py-12">
              <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-start">
                <span className="font-mono text-small tabular-nums text-link">
                  {entry.period}
                </span>
                {entry.isCurrent ? (
                  <span className="eyebrow rounded-pill bg-chip px-2 py-0.5 text-chip-ink">
                    {copy.current}
                  </span>
                ) : null}
              </div>

              <div className="flex gap-5">
                {entry.logo ? (
                  <Image
                    src={entry.logo}
                    alt=""
                    width={56}
                    height={56}
                    className={cn(
                      "size-12 shrink-0 rounded-card border border-line md:size-14",
                      entry.hasFullBleedLogo ? "object-cover" : "bg-white object-contain p-1",
                    )}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-card border border-line bg-subtle font-display text-small font-semibold text-fg md:size-14"
                  >
                    {getNameInitials(entry.title)}
                  </span>
                )}
                <div className="flex flex-col gap-2">
                  <h3 className="h4">{entry.title}</h3>
                  <p className="font-medium text-fg">{entry.role}</p>
                  <p className="max-w-prose text-fg-muted">{entry.description}</p>
                  {entry.highlights?.length ? (
                    <ul className="flex max-w-prose flex-col gap-2 pt-2">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-small text-fg-muted">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500 dark:bg-brand"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
