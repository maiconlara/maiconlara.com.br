import {
  RiArrowRightUpLine,
  RiLightbulbLine,
  RiMailLine,
  RiMapPinLine,
} from "@remixicon/react";

import type { Dictionary } from "@/i18n/get-dictionary";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

const iconTileClassName =
  "flex size-12 shrink-0 items-center justify-center rounded-card bg-page text-link";

const arrowClassName =
  "size-5 shrink-0 transition-ui group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

interface ContactChannelsProps {
  copy: Dictionary["contact"];
}

export function ContactChannels({ copy }: ContactChannelsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Reveal className="md:col-span-2">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="surface-brand group flex h-full min-h-64 flex-col justify-between gap-10 rounded-feature bg-page p-8 text-fg md:p-10"
        >
          <div className="flex items-start justify-between">
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-fg">
              <RiMailLine className="size-5" aria-hidden="true" />
            </span>
            <RiArrowRightUpLine className={arrowClassName} aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-fg-muted">{copy.emailNote}</p>
            <p className="h3 break-all underline decoration-fg/25 decoration-2 underline-offset-[0.2em] transition-ui group-hover:decoration-fg">
              {CONTACT_EMAIL}
            </p>
          </div>
        </a>
      </Reveal>

      <Reveal index={1}>
        <div className="flex h-full flex-col gap-6 rounded-feature bg-subtle p-6 md:p-8">
          <div className="flex items-center gap-4">
            <span className={iconTileClassName}>
              <RiMapPinLine className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="h5">{copy.location.title}</h2>
              <p className="text-small text-fg-muted">{copy.location.city}</p>
            </div>
          </div>
          <div className="mt-auto flex items-start gap-3 border-t border-line pt-5">
            <span className="relative mt-2 flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-brand opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-500 dark:bg-brand" />
            </span>
            <p className="text-small text-fg-muted">{copy.location.availability}</p>
          </div>
        </div>
      </Reveal>

      {SOCIAL_LINKS.map((socialLink, index) => (
        <Reveal key={socialLink.label} index={index + 2}>
          <a
            href={socialLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full items-center gap-4 rounded-feature bg-subtle p-6 transition-ui hover:bg-chip"
          >
            <span className={iconTileClassName}>
              <socialLink.icon className="size-5" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-medium text-fg">{socialLink.label}</span>
              <span className="truncate text-small text-fg-muted">{socialLink.username}</span>
            </span>
            <RiArrowRightUpLine className={`ml-auto text-fg-muted ${arrowClassName}`} aria-hidden="true" />
          </a>
        </Reveal>
      ))}

      <Reveal index={4}>
        <div className="flex h-full items-start gap-3 rounded-feature border border-line p-6">
          <RiLightbulbLine className="mt-0.5 size-5 shrink-0 text-link" aria-hidden="true" />
          <p className="text-small text-fg-muted">
            <span className="font-medium text-fg">{copy.tip}</span> {copy.tipText}
          </p>
        </div>
      </Reveal>
    </div>
  );
}
