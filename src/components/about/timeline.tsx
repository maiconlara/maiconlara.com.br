import Image, { type StaticImageData } from "next/image";

import stays from "@/assets/stays_net_logo.jpeg";
import analitica from "@/assets/analitica.png";
import belogic from "@/assets/belogic.png";
import ufpr from "@/assets/ufpr.png";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Reveal } from "@/components/ui/reveal";

interface TimelineEntry {
  title: string;
  role: string;
  period: string;
  description: string;
  logo: StaticImageData;
  isCurrent?: boolean;
}

interface TimelineProps {
  copy: Dictionary["about"];
}

export function Timeline({ copy }: TimelineProps) {
  const timelineCopy = copy.timeline;

  const entries: TimelineEntry[] = [
    { title: "stays.net", ...timelineCopy.stays, logo: stays, isCurrent: true },
    { title: "Analítica S/A", ...timelineCopy.analitica, logo: analitica },
    { title: "Belogic", ...timelineCopy.belogicMid, logo: belogic },
    { ...timelineCopy.ufpr, logo: ufpr },
    { title: "Belogic", ...timelineCopy.belogicJunior, logo: belogic },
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
                <Image
                  src={entry.logo}
                  alt=""
                  width={56}
                  height={56}
                  className="size-12 shrink-0 rounded-card border border-line bg-white object-contain p-1 md:size-14"
                />
                <div className="flex flex-col gap-2">
                  <h3 className="h4">{entry.title}</h3>
                  <p className="font-medium text-fg">{entry.role}</p>
                  <p className="max-w-prose text-fg-muted">{entry.description}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
