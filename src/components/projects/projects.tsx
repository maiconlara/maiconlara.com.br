"use client";

import { RiExternalLinkLine, RiGithubLine, RiStarLine } from "@remixicon/react";
import { useQuery } from "@tanstack/react-query";

import {
  OUT_OF_GITHUB_REPOS,
  type FeaturedRepo,
} from "@/lib/featured-repos";
import { GITHUB_PROFILE_URL } from "@/lib/site";
import { useDictionary, interpolate } from "@/i18n/dictionary-context";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

const SKELETON_CARD_COUNT = 4;

const iconLinkClassName =
  "flex size-10 items-center justify-center rounded-full border border-line-strong/40 text-fg transition-ui hover:border-fg hover:bg-fg hover:text-fg-inverse";

const fetchRepos = async (): Promise<FeaturedRepo[]> => {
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

export const Projects = () => {
  const dict = useDictionary();
  const projectsCopy = dict.projects;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["github-repos"],
    queryFn: fetchRepos,
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const projects = data && [...OUT_OF_GITHUB_REPOS, ...data];
  const hasLoadFailed = isError || !data || data.length === 0;

  return (
    <div className="flex flex-col gap-16 md:gap-20">
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2" role="status" aria-busy="true">
          {Array.from({ length: SKELETON_CARD_COUNT }).map((_, index) => (
            <ProjectCardSkeleton key={index} />
          ))}
        </div>
      ) : hasLoadFailed ? (
        <p className="rounded-card bg-subtle px-6 py-12 text-center text-fg-muted">
          {projectsCopy.loadError}
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.id}>
              <Reveal index={index}>
                <article className="flex h-full flex-col gap-5 rounded-card bg-subtle p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow pt-3 text-fg-muted">
                      {project.url ? projectsCopy.publicRepo : projectsCopy.clientWork}
                    </p>
                    <div className="flex shrink-0 gap-2">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={iconLinkClassName}
                          aria-label={interpolate(projectsCopy.viewOnGitHub, {
                            name: project.name,
                          })}
                        >
                          <RiGithubLine className="size-5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.homepage ? (
                        <a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={iconLinkClassName}
                          aria-label={interpolate(projectsCopy.viewLive, {
                            name: project.name,
                          })}
                        >
                          <RiExternalLinkLine className="size-5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <h3 className="h4">{project.name}</h3>

                  <p className="line-clamp-3 text-fg-muted">
                    {project.description || projectsCopy.noDescription}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    {project.language ? (
                      <span className="inline-flex items-center gap-2 rounded-pill border border-line-strong/30 px-2.5 py-1 text-tiny font-medium text-fg">
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full"
                          style={{ backgroundColor: project.languageColor }}
                        />
                        {project.language}
                      </span>
                    ) : null}
                    {project.stars > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-pill border border-line-strong/30 px-2.5 py-1 font-mono text-tiny tabular-nums text-fg">
                        <RiStarLine className="size-3.5" aria-hidden="true" />
                        {project.stars}
                      </span>
                    ) : null}
                    {project.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-pill bg-chip px-2.5 py-1 text-tiny font-medium text-chip-ink"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
        <p className="body-md max-w-xl text-fg-muted">{projectsCopy.wantMore}</p>
        <ButtonLink href={GITHUB_PROFILE_URL} variant="secondary" icon={RiGithubLine}>
          {projectsCopy.viewGitHub}
        </ButtonLink>
      </div>
    </div>
  );
};
