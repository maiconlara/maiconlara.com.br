"use client";

import {
  RiBarChartBoxLine,
  RiCalendarLine,
  RiCodeLine,
  RiStarLine,
  RiUserStarLine,
} from "@remixicon/react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Reveal } from "@/components/ui/reveal";
import {
  useDictionary,
  useLocale,
  interpolate,
} from "@/i18n/dictionary-context";

interface ContributionCell {
  date: string;
  count: number;
}

interface GithubStats {
  publicRepos: number;
  totalStars: number;
  yearsActive: number;
  followers: number;
  topLanguages: Array<{ name: string; percentage: number; color: string }>;
  weeklyActivity: Array<{ day: string; commits: number; date?: string }>;
  contribution: ContributionCell[];
  contributionTotal: number;
}

const fetchStats = async (): Promise<GithubStats> => {
  const res = await fetch("/api/github/stats");
  if (!res.ok) throw new Error("Failed to fetch GitHub stats");
  return res.json();
};

const formatCount = (n: number) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return `${n}+`;
};

type WeekdayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

const WEEKDAY_KEY_MAP: Record<string, WeekdayKey> = {
  Mon: "mon",
  Tue: "tue",
  Wed: "wed",
  Thu: "thu",
  Fri: "fri",
  Sat: "sat",
  Sun: "sun",
};

const EASE_OUT = [0.2, 0, 0, 1] as const;

const CONTRIBUTION_LEVELS = [
  "bg-page",
  "bg-chart/25",
  "bg-chart/45",
  "bg-chart/70",
  "bg-chart",
];

const panelStyles = "rounded-card bg-subtle p-6 md:p-8";
const tooltipStyles =
  "rounded-card border-line bg-popover px-2.5 py-1.5 font-mono text-tiny text-fg shadow-none";

function PanelTitle({
  icon: Icon,
  children,
}: {
  icon: typeof RiCalendarLine;
  children: string;
}) {
  return (
    <h3 className="h5 flex items-center gap-2.5">
      <Icon className="size-5 text-link" aria-hidden="true" />
      {children}
    </h3>
  );
}

export function Dashboard() {
  const dict = useDictionary();
  const locale = useLocale();
  const d = dict.dashboard;

  const { data, isLoading } = useQuery({
    queryKey: ["github-stats"],
    queryFn: fetchStats,
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const stats = [
    {
      label: d.stats.yearsOnGitHub,
      value: data ? `${data.yearsActive}+` : null,
      icon: RiCalendarLine,
    },
    {
      label: d.stats.publicRepos,
      value: data ? formatCount(data.publicRepos) : null,
      icon: RiCodeLine,
    },
    {
      label: d.stats.githubStars,
      value: data ? formatCount(data.totalStars) : null,
      icon: RiStarLine,
    },
    {
      label: d.stats.followers,
      value: data ? formatCount(data.followers) : null,
      icon: RiUserStarLine,
    },
  ];

  const contribution = data?.contribution ?? [];
  const contributionMax = useMemo(
    () => Math.max(...contribution.map((c) => c.count), 1),
    [contribution]
  );

  const contributionWeeks = useMemo<
    Array<Array<ContributionCell | null>>
  >(() => {
    if (contribution.length === 0) return [];
    const sorted = [...contribution].sort((a, b) =>
      a.date.localeCompare(b.date)
    );

    const weeks: Array<Array<ContributionCell | null>> = [];
    let currentWeek: Array<ContributionCell | null> = new Array(7).fill(null);
    let currentWeekday = new Date(sorted[0].date).getUTCDay();

    for (const day of sorted) {
      const weekday = new Date(day.date).getUTCDay();
      if (weekday < currentWeekday) {
        weeks.push(currentWeek);
        currentWeek = new Array(7).fill(null);
      }
      currentWeek[weekday] = day;
      currentWeekday = weekday;
    }
    weeks.push(currentWeek);
    return weeks;
  }, [contribution]);

  const monthLabels = useMemo(() => {
    const labels: Record<number, string> = {};
    let last = "";
    contributionWeeks.forEach((week, i) => {
      const first = week.find((day): day is ContributionCell => day !== null);
      if (!first) return;
      const month = new Date(first.date).toLocaleString(locale, {
        month: "short",
      });
      if (month !== last) {
        labels[i] = month;
        last = month;
      }
    });
    return labels;
  }, [contributionWeeks, locale]);

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(locale, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const getContributionLevelClass = (count: number) => {
    if (count === 0) return CONTRIBUTION_LEVELS[0];
    const ratio = count / contributionMax;
    if (ratio > 0.75) return CONTRIBUTION_LEVELS[4];
    if (ratio > 0.5) return CONTRIBUTION_LEVELS[3];
    if (ratio > 0.25) return CONTRIBUTION_LEVELS[2];
    return CONTRIBUTION_LEVELS[1];
  };

  const weeklyActivity = data?.weeklyActivity ?? [
    { day: "Mon", commits: 0 },
    { day: "Tue", commits: 0 },
    { day: "Wed", commits: 0 },
    { day: "Thu", commits: 0 },
    { day: "Fri", commits: 0 },
    { day: "Sat", commits: 0 },
    { day: "Sun", commits: 0 },
  ];
  const maxCommits = Math.max(...weeklyActivity.map((day) => day.commits), 1);

  const languages =
    data?.topLanguages && data.topLanguages.length > 0
      ? data.topLanguages
      : [];

  const translateDay = (day: string) => {
    const key = WEEKDAY_KEY_MAP[day];
    return key ? d.weekdays[key] : day;
  };

  const commitsLabel = (count: number, dateLabel: string) =>
    interpolate(d.commitsOn, {
      count,
      plural: count === 1 ? "" : "s",
      date: dateLabel,
    });

  const contributionsLabel = (count: number, dateLabel: string) =>
    interpolate(d.contributionsOn, {
      count,
      plural: count === 1 ? "" : "s",
      date: dateLabel,
    });

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <li key={stat.label}>
            <Reveal index={index}>
              <div className={cn(panelStyles, "flex h-full flex-col gap-10")}>
                <stat.icon className="size-5 text-fg-muted" aria-hidden="true" />
                <div className="flex flex-col gap-2">
                  {stat.value ? (
                    <span className="font-mono text-4xl font-medium tabular-nums tracking-tight text-fg md:text-5xl">
                      {stat.value}
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="block h-10 w-20 animate-pulse rounded-card bg-page md:h-12"
                    />
                  )}
                  <p className="text-small text-fg-muted">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <Reveal>
          <div className={cn(panelStyles, "flex h-full flex-col gap-8")}>
            <PanelTitle icon={RiCalendarLine}>{d.weeklyActivity}</PanelTitle>

            <TooltipProvider delayDuration={80} skipDelayDuration={200}>
              <div className="mt-auto flex h-36 items-end justify-between gap-2 sm:gap-3">
                {weeklyActivity.map((day, index) => {
                  const ratio = day.commits / maxCommits;
                  const targetHeight =
                    day.commits === 0 ? 0 : Math.max(ratio * 100, 8);

                  const dayLabel = translateDay(day.day);
                  const label = day.date ? formatDate(day.date) : dayLabel;

                  return (
                    <Tooltip key={day.day + index}>
                      <TooltipTrigger asChild>
                        <div className="flex h-full flex-1 cursor-default flex-col items-center justify-end gap-2">
                          <div className="relative flex w-full flex-1 items-end rounded-[4px] bg-page">
                            <motion.div
                              initial={{ height: 0 }}
                              whileInView={{ height: `${targetHeight}%` }}
                              viewport={{ once: true }}
                              transition={{
                                delay: 0.2 + index * 0.06,
                                duration: 0.6,
                                ease: EASE_OUT,
                              }}
                              className={cn(
                                "w-full rounded-[4px] bg-chart",
                                isLoading && "animate-pulse"
                              )}
                            />
                          </div>
                          <span className="font-mono text-tiny leading-none text-fg-muted">
                            {dayLabel}
                          </span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className={tooltipStyles}>
                        {commitsLabel(day.commits, label)}
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </TooltipProvider>
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className={cn(panelStyles, "flex h-full flex-col gap-8")}>
            <PanelTitle icon={RiBarChartBoxLine}>{d.topLanguages}</PanelTitle>

            <ul className="flex flex-col gap-5">
              {isLoading || languages.length === 0
                ? Array.from({ length: 4 }).map((_, i) => (
                    <li key={i} className="flex flex-col gap-2">
                      <div className="flex justify-between">
                        <span className="h-4 w-20 animate-pulse rounded bg-page" />
                        <span className="h-4 w-8 animate-pulse rounded bg-page" />
                      </div>
                      <div className="h-1.5 animate-pulse rounded-full bg-page" />
                    </li>
                  ))
                : languages.map((lang, index) => (
                    <li key={lang.name} className="flex flex-col gap-2">
                      <div className="flex items-baseline justify-between text-small">
                        <span className="text-fg">{lang.name}</span>
                        <span className="font-mono text-tiny tabular-nums text-fg-muted">
                          {lang.percentage}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-page">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.2 + index * 0.08,
                            duration: 0.6,
                            ease: EASE_OUT,
                          }}
                          className={cn(
                            "h-full rounded-full",
                            index === 0 ? "bg-chart" : "bg-chart/50"
                          )}
                        />
                      </div>
                    </li>
                  ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className={panelStyles}>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <PanelTitle icon={RiCodeLine}>{d.contributionGraph}</PanelTitle>
            {data?.contributionTotal ? (
              <span className="font-mono text-tiny text-fg-muted">
                {interpolate(d.contributionsLastYear, {
                  count: data.contributionTotal.toLocaleString(locale),
                })}
              </span>
            ) : null}
          </div>

          {isLoading ? (
            <div className="aspect-[53/7] w-full animate-pulse rounded-card bg-page" />
          ) : contribution.length === 0 ? (
            <p className="py-10 text-center text-small text-fg-muted">
              {interpolate(d.contributionUnavailable, {
                scope: "read:user",
              })}
            </p>
          ) : (
            <TooltipProvider delayDuration={60} skipDelayDuration={200}>
              <div className="w-full">
                <div
                  className="mb-1.5 grid w-full gap-[3px] font-mono text-[10px] text-fg-muted"
                  style={{
                    gridTemplateColumns: `repeat(${contributionWeeks.length}, minmax(0, 1fr))`,
                  }}
                >
                  {contributionWeeks.map((_, i) => (
                    <span
                      key={i}
                      className="overflow-visible whitespace-nowrap leading-3"
                    >
                      {monthLabels[i] ?? ""}
                    </span>
                  ))}
                </div>

                <div
                  className="grid w-full min-w-0 gap-[3px]"
                  style={{
                    aspectRatio: `${contributionWeeks.length} / 7`,
                    gridTemplateColumns: `repeat(${contributionWeeks.length}, minmax(0, 1fr))`,
                    gridTemplateRows: "repeat(7, minmax(0, 1fr))",
                    gridAutoFlow: "column",
                  }}
                >
                  {contributionWeeks.flatMap((week, wi) =>
                    week.map((day, di) => {
                      if (!day) {
                        return <div key={`empty-${wi}-${di}`} aria-hidden />;
                      }
                      return (
                        <Tooltip key={`${wi}-${di}-${day.date}`}>
                          <TooltipTrigger asChild>
                            <div
                              className={cn(
                                "cursor-default rounded-[2px]",
                                getContributionLevelClass(day.count)
                              )}
                            />
                          </TooltipTrigger>
                          <TooltipContent side="top" className={tooltipStyles}>
                            {contributionsLabel(day.count, formatDate(day.date))}
                          </TooltipContent>
                        </Tooltip>
                      );
                    })
                  )}
                </div>

                <div className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[10px] text-fg-muted">
                  <span className="mr-1">{d.less}</span>
                  {CONTRIBUTION_LEVELS.map((level) => (
                    <div key={level} className={cn("size-3 rounded-[2px]", level)} />
                  ))}
                  <span className="ml-1">{d.more}</span>
                </div>
              </div>
            </TooltipProvider>
          )}
        </div>
      </Reveal>
    </div>
  );
}
