"use client";

import {
  RiCodeSSlashLine,
  RiGitBranchLine,
  RiTerminalBoxLine,
  type RemixiconComponentType,
} from "@remixicon/react";

import { useDictionary } from "@/i18n/dictionary-context";
import { cn } from "@/lib/utils";

type TokenKind = "keyword" | "name" | "key" | "punct" | "string" | "value";

type CodeLine = Array<[TokenKind, string]>;

const tokenStyles: Record<TokenKind, string> = {
  keyword: "italic text-fg-muted",
  name: "text-fg",
  key: "text-fg",
  punct: "text-fg-muted",
  string: "text-brand",
  value: "text-brand-200",
};

interface Tile {
  position: string;
  icon?: RemixiconComponentType;
}

const tiles: Tile[] = [
  { position: "left-[4cqw] top-[4cqw]", icon: RiCodeSSlashLine },
  { position: "left-[17.5cqw] top-[4cqw]" },
  { position: "left-[4cqw] top-[17.5cqw]" },
  { position: "left-[85cqw] top-[4cqw]" },
  { position: "left-[4cqw] top-[58cqw]", icon: RiTerminalBoxLine },
  { position: "left-[4cqw] top-[71.5cqw]" },
];

/**
 * Decorative stage beside the home hero: a code card framed by an offset
 * brand line and module tiles. Every measure is in `cqw` on a 7 by 6 grid
 * (11cqw tiles, 2.5cqw gaps), so the frame always runs through the middle of
 * its corner tiles. Below `sm` only the code card is shown.
 */
export function HeroStage() {
  const dict = useDictionary();
  const role = dict.about.timeline.stays.role;

  const lines: CodeLine[] = [
    [["keyword", "const "], ["name", "maicon"], ["punct", " = {"]],
    [["key", "  role"], ["punct", ": "], ["string", `"${role}"`], ["punct", ","]],
    [["key", "  company"], ["punct", ": "], ["string", '"stays.net"'], ["punct", ","]],
    [["key", "  basedIn"], ["punct", ": "], ["string", '"Curitiba, BR"'], ["punct", ","]],
    [["key", "  stack"], ["punct", ": ["], ["string", '"Next.js"'], ["punct", ", "], ["string", '"TypeScript"'], ["punct", ","]],
    [["string", '          "React"'], ["punct", ", "], ["string", '"Node.js"'], ["punct", "],"]],
    [["key", "  codingSince"], ["punct", ": "], ["value", "2022"], ["punct", ","]],
    [["key", "  openToWork"], ["punct", ": "], ["value", "true"], ["punct", ","]],
    [["punct", "};"]],
  ];

  return (
    <div aria-hidden="true" className="relative [container-type:inline-size] sm:aspect-[100/86.5]">
      <span className="absolute left-[9.5cqw] top-[9.5cqw] hidden h-[54cqw] w-[81cqw] rounded-feature border border-brand-400 dark:border-brand sm:block" />

      {tiles.map((tile) => (
        <span
          key={tile.position}
          className={cn(
            "absolute hidden size-[11cqw] place-items-center rounded-card border sm:grid",
            tile.position,
            tile.icon ? "border-transparent bg-brand text-black" : "border-fg/10 bg-page",
          )}
        >
          {tile.icon ? <tile.icon className="size-[46%]" /> : null}
        </span>
      ))}

      <div className="surface-dark relative flex flex-col overflow-hidden rounded-card border border-line bg-page sm:absolute sm:left-[17.5cqw] sm:top-[17.5cqw] sm:h-[65cqw] sm:w-[78.5cqw]">
        <div className="flex items-center justify-between border-b border-line px-3 py-2.5 xl:px-4">
          <span className="inline-flex items-center gap-2 font-mono text-tiny text-fg">
            <span className="size-1.5 rounded-full bg-brand" />
            maicon.ts
          </span>
          <span className="font-mono text-tiny text-fg-muted">TS</span>
        </div>

        <pre className="flex-1 overflow-hidden bg-subtle px-3 py-3 font-mono text-[11px] leading-[1.6] xl:px-4 xl:py-4 xl:text-tiny xl:leading-[1.7]">
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="flex gap-4">
              <span className="w-[2ch] shrink-0 select-none text-right text-fg-muted/50">
                {lineIndex + 1}
              </span>
              <span className="whitespace-pre">
                {line.map(([kind, text], tokenIndex) => (
                  <span key={tokenIndex} className={tokenStyles[kind]}>
                    {text}
                  </span>
                ))}
                {lineIndex === lines.length - 1 ? (
                  <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-brand motion-safe:animate-caret-blink" />
                ) : null}
              </span>
            </span>
          ))}
        </pre>

        <div className="hidden items-center justify-between border-t border-line px-4 py-2 font-mono text-tiny text-fg-muted xl:flex">
          <span className="inline-flex items-center gap-1.5">
            <RiGitBranchLine className="size-3.5" />
            main
          </span>
          <span>UTF-8</span>
        </div>
      </div>
    </div>
  );
}
