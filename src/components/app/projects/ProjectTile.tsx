import {
  projectTileId,
  projectTint,
  projectTone,
  type Project,
} from "./project";
import { enterProject, isPlainClick, projectPath } from "./projectRoute";

import { cn } from "@/components/lib/utils";
import { Badge } from "@/components/peduncle/Badge";
import { BodyText, Heading } from "@/components/peduncle/Typography";

export interface ProjectTileProps {
  project: Project;
}

/**
 * One project: a block washed faintly in its colour (where its image will go), or set in its
 * palette's colours as they are (its page's, so it grows into the same), with its title and
 * tags set inside at the bottom; the summary slides open beneath them on hover. The whole block is
 * the link into the project, which grows out of it. Stacked on phones; in the grid it takes
 * whatever height its row leaves.
 */
export function ProjectTile({ project }: ProjectTileProps) {
  const isFeature = project.tile === "feature";
  const hasPalette = project.palette !== undefined;

  return (
    <li
      className={cn(
        // Stacked on phones, each its own shape (Tulip taller); in the grid, its row's height.
        "relative flex focus-within:z-10 hover:z-10 md:aspect-auto md:min-h-0",
        isFeature ? "aspect-square md:col-span-2 lg:row-span-2" : "aspect-4/3",
      )}
    >
      <a
        id={projectTileId(project.id)}
        href={projectPath(project.id)}
        onClick={(event) => {
          if (!isPlainClick(event)) return;
          event.preventDefault();
          enterProject(project.id);
        }}
        data-palette={hasPalette ? "" : undefined}
        style={hasPalette ? projectTone(project) : undefined}
        // Grows a touch on hover or keyboard focus, lifted over its neighbours (by the li) so the
        // growth isn't clipped.
        className="group relative flex w-full flex-col justify-end overflow-hidden rounded-xl p-m transition-transform duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus motion-safe:hover:scale-102 motion-safe:focus-visible:scale-102"
      >
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 transition-opacity duration-500 ease-out",
            hasPalette
              ? "opacity-100"
              : "opacity-15 group-hover:opacity-25 group-focus-visible:opacity-25",
          )}
          style={{ backgroundColor: projectTint(project) }}
        />
        <div className="relative flex flex-col gap-xs">
          <Heading level="h3">{project.title}</Heading>
          <ul aria-label="Tags" className="flex flex-wrap gap-s">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Badge size="sm" className="px-s py-xs font-semibold">
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>
          {/* With a mouse it opens on hover (or keyboard focus); touch has no hover, so it stays open. */}
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-out pointer-fine:grid-rows-[0fr] pointer-fine:opacity-0 pointer-fine:group-hover:grid-rows-[1fr] pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:grid-rows-[1fr] pointer-fine:group-focus-visible:opacity-100">
            <div className="overflow-hidden">
              <BodyText className="line-clamp-2 text-foreground-secondary">
                {project.summary}
              </BodyText>
            </div>
          </div>
        </div>
      </a>
    </li>
  );
}
