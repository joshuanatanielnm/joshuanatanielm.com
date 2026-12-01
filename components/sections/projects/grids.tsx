import { getProject } from "@/server/keystatic";
import { resolveProjectLabels } from "@/components/sections/projects/resolve-labels";
import {
  ProjectsBrowser,
  type BrowsableProject,
} from "@/components/sections/projects/browser";

/** Loads every project and hands the list to the searchable, filterable grid. */
export async function ProjectsArchiveGrid() {
  const projects = (await getProject()).entries;

  const items: BrowsableProject[] = await Promise.all(
    projects.map(async (project) => {
      const { techLabels, tagLabels } = await resolveProjectLabels(
        project.techStack,
        project.tags
      );

      return {
        name: project.name,
        subtitle: project.subtitle,
        url: project.link.value?.href ?? "",
        imageUrl: project.previewUrl ?? "",
        techLabels,
        tagLabels,
        tags: project.tags.filter((tag): tag is string => Boolean(tag)),
      };
    })
  );

  return <ProjectsBrowser projects={items} />;
}
