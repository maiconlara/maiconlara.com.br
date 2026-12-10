import { RiSparkling2Line } from "@remixicon/react";

import type { Dictionary } from "@/i18n/get-dictionary";
import { Reveal } from "@/components/ui/reveal";
import { TECH_CATEGORIES } from "@/lib/tech-stack";

interface TechCategoriesProps {
  copy: Dictionary["stack"];
}

export function TechCategories({ copy }: TechCategoriesProps) {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <ol className="border-b border-line">
        {TECH_CATEGORIES.map((category, index) => (
          <li key={category.key} className="border-t border-line">
            <Reveal index={index}>
              <div className="grid gap-5 py-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-12 md:py-10">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-small tabular-nums text-link">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="h4">{copy.categories[category.key]}</h2>
                </div>

                <ul className="flex flex-wrap content-start gap-2">
                  {category.items.map((techName) => (
                    <li
                      key={techName}
                      className="rounded-pill border border-line bg-subtle px-3.5 py-1.5 text-small text-fg"
                    >
                      {techName}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div className="surface-dark flex flex-col gap-6 rounded-feature bg-page p-8 text-fg md:flex-row md:items-center md:gap-10 md:p-12">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-card bg-brand text-black">
            <RiSparkling2Line className="size-6" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="h3">{copy.alwaysLearning}</h2>
            <p className="body-md max-w-2xl text-fg-muted">{copy.alwaysLearningText}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
