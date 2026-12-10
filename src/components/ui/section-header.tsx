import { cn } from "@/lib/utils";
import { ButtonLink } from "./button-link";
import { Eyebrow } from "./eyebrow";

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  index?: string;
  lead?: string;
  cta?: { label: string; href: string };
  layout?: "stacked" | "split";
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  index,
  lead,
  cta,
  layout = "stacked",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        layout === "split" && "md:grid md:grid-cols-2 md:items-end md:gap-16",
      )}
    >
      <div className="flex flex-col gap-4">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 id={id} className="h2 max-w-2xl">
          {title}
        </h2>
      </div>

      {lead || cta ? (
        <div className="flex flex-col items-start gap-6">
          {lead ? <p className="body-md max-w-xl text-fg-muted">{lead}</p> : null}
          {cta ? (
            <ButtonLink href={cta.href} variant="secondary" size="sm">
              {cta.label}
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
