"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react/dist/ssr";
import { ProjectCard } from "@/components/sections/projects/list";
import { cn } from "@/utils/ui";

export type BrowsableProject = {
  name: string;
  subtitle: string;
  url: string;
  imageUrl: string;
  techLabels: string[];
  tagLabels: string[];
  /** Tag slugs, e.g. "web3", "personal-project". Filters match on these. */
  tags: string[];
};

// Tags that mark something as not client or company work.
const SIDE_PROJECT_TAGS = ["personal-project", "exploration", "community-project"];

const hasAny = (project: BrowsableProject, tags: string[]) =>
  project.tags.some((tag) => tags.includes(tag));

/**
 * Project types, in the order the chips appear. Each is derived from the
 * tags set in the CMS, so tagging a project is all it takes to file it.
 * A type with no projects is not shown.
 */
const FILTERS: {
  id: string;
  label: string;
  match: (project: BrowsableProject) => boolean;
}[] = [
  { id: "all", label: "All", match: () => true },
  { id: "work", label: "Work", match: (p) => !hasAny(p, SIDE_PROJECT_TAGS) },
  {
    id: "personal",
    label: "Personal & community",
    match: (p) => hasAny(p, SIDE_PROJECT_TAGS),
  },
  { id: "web3", label: "Web3", match: (p) => hasAny(p, ["web3"]) },
  { id: "ai", label: "AI", match: (p) => hasAny(p, ["ai"]) },
  {
    id: "marketing",
    label: "Marketing sites",
    match: (p) => hasAny(p, ["marketing-site"]),
  },
  { id: "mobile", label: "Mobile", match: (p) => hasAny(p, ["ios", "android"]) },
  {
    id: "dataviz",
    label: "Data viz",
    match: (p) => hasAny(p, ["data-visualization-site"]),
  },
];

export function ProjectsBrowser({ projects }: { projects: BrowsableProject[] }) {
  const [query, setQuery] = useState("");
  const [filterId, setFilterId] = useState("all");

  const filters = useMemo(
    () =>
      FILTERS.map((filter) => ({
        ...filter,
        count: projects.filter(filter.match).length,
      })).filter((filter) => filter.id === "all" || filter.count > 0),
    [projects]
  );

  const results = useMemo(() => {
    const filter = FILTERS.find((f) => f.id === filterId) ?? FILTERS[0];
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return projects.filter((project) => {
      if (!filter.match(project)) return false;
      if (words.length === 0) return true;
      const haystack = [
        project.name,
        project.subtitle,
        ...project.techLabels,
        ...project.tagLabels,
      ]
        .join(" ")
        .toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [projects, query, filterId]);

  const filtering = query.trim() !== "" || filterId !== "all";
  const reset = () => {
    setQuery("");
    setFilterId("all");
  };

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <MagnifyingGlass
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, stack or tag"
            aria-label="Search projects"
            className="h-10 w-full rounded-md border border-border bg-card pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div
          role="radiogroup"
          aria-label="Project type"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const checked = filter.id === filterId;
            return (
              <button
                key={filter.id}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => setFilterId(filter.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  checked
                    ? "border-brand/40 bg-brand-muted font-medium text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                )}
              >
                {filter.label}
                <span className="text-xs tabular-nums text-muted-foreground">
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {results.length === projects.length
          ? `${projects.length} projects`
          : `${results.length} of ${projects.length} projects`}
      </p>

      {results.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:items-start lg:gap-6">
          {results.map((project) => (
            <ProjectCard
              key={project.name}
              title={project.name}
              description={project.subtitle}
              projectUrl={project.url}
              techLabels={project.techLabels}
              tagLabels={project.tagLabels}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-md border border-dashed border-border px-6 py-12 text-center">
          <p className="text-foreground">Nothing matches that.</p>
          {filtering ? (
            <button
              type="button"
              onClick={reset}
              className="mt-2 text-sm text-muted-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground hover:decoration-brand"
            >
              Clear search and filters
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
