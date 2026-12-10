"use client";

import { RiExternalLinkLine, RiGithubLine, RiStarLine } from "@remixicon/react";
import { useQuery } from "@tanstack/react-query";

import { DELIVERED_PROJECTS, type DeliveredProject } from "@/lib/delivered-projects";
import type { FeaturedRepo } from "@/lib/featured-repos";
import { GITHUB_PROFILE_URL } from "@/lib/site";
import { useDictionary, interpolate } from "@/i18n/dictionary-context";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

const SKELETON_CARD_COUNT = 4;

const iconLinkClassName =
  "flex size-10 items-center justify-center rounded-full border border-line-strong/40 text-fg transition-ui hover:border-fg hover:bg-fg hover:text-fg-inverse";

const topicChipClassName =
  "rounded-pill bg-chip px-2.5 py-1 text-tiny font-medium text-chip-ink";

const fetchFeaturedRepos = async (): Promise<FeaturedRepo[]> => {
  const res = await fetch("/api/github/repos?limit=4");
  if (!res.ok) throw new Error("Failed to fetch GitHub repos");
  return res.json();
};

function ProjectCardSkeleton() {
  return (
    <div className="flex h-full flex-col gap-6 rounded-card bg-subtle p-6 md:p-8" aria-hidden="true">
      <div className="flex items-start justify-between">
        <div className="h-3 w-28 animate-pulse rounded-pill bg-page" />
        <div className="flex gap-2">
          <div className="size-10 animate-pulse rounded-full bg-page" />
          <div className="size-10 animate-pulse rounded-full bg-page" />
        </div>
      </div>
      <div className="h-6 w-3/5 animate-pulse rounded-pill bg-page" />
      <div className="flex flex-col gap-2">
        <div className="h-3 w-full animate-pulse rounded-pill bg-page" />
        <div className="h-3 w-4/5 animate-pulse rounded-pill bg-page" />
      </div>
      <div className="mt-auto flex gap-2">
        <div className="h-6 w-20 animate-pulse rounded-pill bg-page" />
        <div className="h-6 w-14 animate-pulse rounded-pill bg-page" />
      </div>
    </div>
  );
}

interface DeliveredProjectCardProps {
  project: DeliveredProject;
}

function DeliveredProjectCard({ project }: DeliveredProjectCardProps) {
  const projectsCopy = useDictionary().projects;
  const projectCopy = projectsCopy.delivered.items[project.key];
  const originLabel = project.organization ?? projectsCopy.conceptWork;

  return (
    <article className="flex h-full flex-col gap-5 rounded-card bg-subtle p-6 md:p-8">
      <div className="flex min-h-10 items-center justify-between gap-4">
        <p className="eyebrow text-fg-muted">
          {originLabel} · {project.year}
        </p>
        {project.homepage ? (
          <a
            href={project.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLinkClassName}
            aria-label={interpolate(projectsCopy.viewLive, { name: projectCopy.name })}
          >
            <RiExternalLinkLine className="size-5" aria-hidden="true" />
          </a>
        ) : null}
      </div>

      <h3 className="h4">{projectCopy.name}</h3>

      <p className="text-fg-muted">{projectCopy.description}</p>

      <ul className="flex flex-col gap-2.5">
        {projectCopy.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-small text-fg">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500 dark:bg-brand"
            />
            {highlight}
          </li>
        ))}
      </ul>

      <ul className="mt-auto flex flex-wrap gap-2 pt-2">
        {project.topics.map((topic) => (
          <li key={topic} className={topicChipClassName}>
            {topic}
          </li>
        ))}
      </ul>
    </article>
  );
}

interface RepoCardProps {
  repo: FeaturedRepo;
}

function RepoCard({ repo }: RepoCardProps) {
  const projectsCopy = useDictionary().projects;

  return (
    <article className="flex h-full flex-col gap-5 rounded-card bg-subtle p-6 md:p-8">
      <div className="flex min-h-10 items-center justify-between gap-4">
        <p className="eyebrow text-fg-muted">{projectsCopy.publicRepo}</p>
        <div className="flex shrink-0 gap-2">
          {repo.url ? (
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLinkClassName}
              aria-label={interpolate(projectsCopy.viewOnGitHub, { name: repo.name })}
            >
              <RiGithubLine className="size-5" aria-hidden="true" />
            </a>
          ) : null}
          {repo.homepage ? (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLinkClassName}
              aria-label={interpolate(projectsCopy.viewLive, { name: repo.name })}
            >
              <RiExternalLinkLine className="size-5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      <h3 className="h4">{repo.name}</h3>

      <p className="line-clamp-3 text-fg-muted">
        {repo.description || projectsCopy.noDescription}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        {repo.language ? (
          <span className="inline-flex items-center gap-2 rounded-pill border border-line-strong/30 px-2.5 py-1 text-tiny font-medium text-fg">
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: repo.languageColor }}
            />
            {repo.language}
          </span>
        ) : null}
        {repo.stars > 0 ? (
          <span className="inline-flex items-center gap-1 rounded-pill border border-line-strong/30 px-2.5 py-1 font-mono text-tiny tabular-nums text-fg">
            <RiStarLine className="size-3.5" aria-hidden="true" />
            {repo.stars}
          </span>
        ) : null}
        {repo.topics.slice(0, 3).map((topic) => (
          <span key={topic} className={topicChipClassName}>
            {topic}
          </span>
        ))}
      </div>
    </article>
  );
}

export const Projects = () => {
  const projectsCopy = useDictionary().projects;

  const { data: featuredRepos, isLoading } = useQuery({
    queryKey: ["github-repos"],
    queryFn: fetchFeaturedRepos,
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  return (
    <div className="flex flex-col gap-20 md:gap-28">
      <section aria-labelledby="delivered-projects-title" className="flex flex-col gap-8 md:gap-10">
        <h2 id="delivered-projects-title" className="h3">
          {projectsCopy.delivered.title}
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {DELIVERED_PROJECTS.map((project, index) => (
            <li key={project.key}>
              <Reveal index={index}>
                <DeliveredProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="github-repos-title" className="flex flex-col gap-8 md:gap-10">
        <h2 id="github-repos-title" className="h3">
          {projectsCopy.reposTitle}
        </h2>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2" role="status" aria-busy="true">
            {Array.from({ length: SKELETON_CARD_COUNT }).map((_, index) => (
              <ProjectCardSkeleton key={index} />
            ))}
          </div>
        ) : featuredRepos && featuredRepos.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {featuredRepos.map((repo, index) => (
              <li key={repo.id}>
                <Reveal index={index}>
                  <RepoCard repo={repo} />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-card bg-subtle px-6 py-12 text-center text-fg-muted">
            {projectsCopy.loadError}
          </p>
        )}

        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <p className="body-md max-w-xl text-fg-muted">{projectsCopy.wantMore}</p>
          <ButtonLink href={GITHUB_PROFILE_URL} variant="secondary" icon={RiGithubLine}>
            {projectsCopy.viewGitHub}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
};
