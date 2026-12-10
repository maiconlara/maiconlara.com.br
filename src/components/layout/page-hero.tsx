import Link from "next/link";
import { RiArrowLeftLine } from "@remixicon/react";

import { Eyebrow } from "@/components/ui/eyebrow";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  back?: { href: string; label: string };
}

export function PageHero({ eyebrow, title, lead, back }: PageHeroProps) {
  return (
    <section className="surface-swap bg-page pb-12 pt-14 md:pb-20 md:pt-24">
      <div className="container flex flex-col gap-10">
        {back ? (
          <Link
            href={back.href}
            className="inline-flex w-fit items-center gap-2 text-small font-medium text-fg-muted transition-ui hover:text-fg"
          >
            <RiArrowLeftLine className="size-4" aria-hidden="true" />
            {back.label}
          </Link>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
          <div className="flex flex-col gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="h1">{title}</h1>
          </div>
          <p className="body-md max-w-xl text-fg-muted">{lead}</p>
        </div>
      </div>
    </section>
  );
}
