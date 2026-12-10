import type { ComponentType, SVGProps } from "react";
import {
  RiGitRepositoryLine,
  RiLoopLeftLine,
  RiPlugLine,
  RiTeamLine,
} from "@remixicon/react";

import type { Dictionary } from "@/i18n/get-dictionary";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

type AiPracticeKey = keyof Dictionary["about"]["ai"]["items"];

interface AiPractice {
  key: AiPracticeKey;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const AI_PRACTICES: AiPractice[] = [
  { key: "separateRoles", icon: RiTeamLine },
  { key: "fixUntilPass", icon: RiLoopLeftLine },
  { key: "realContext", icon: RiPlugLine },
  { key: "repoStandards", icon: RiGitRepositoryLine },
];

interface AiWorkflowProps {
  copy: Dictionary["about"]["ai"];
}

export function AiWorkflow({ copy }: AiWorkflowProps) {
  return (
    <section aria-labelledby="ai-workflow-title" className="surface-swap bg-page section-md">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="flex flex-col gap-5">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 id="ai-workflow-title" className="h2">
            {copy.title}
          </h2>
          <p className="body-md max-w-xl text-fg-muted">{copy.lead}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {AI_PRACTICES.map(({ key, icon: PracticeIcon }, index) => (
            <li key={key}>
              <Reveal index={index}>
                <article className="flex h-full flex-col gap-4 rounded-card bg-subtle p-6 md:p-8">
                  <span className="flex size-11 items-center justify-center rounded-card bg-brand text-black">
                    <PracticeIcon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="h5 font-display">{copy.items[key].title}</h3>
                  <p className="text-small text-fg-muted">{copy.items[key].description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
