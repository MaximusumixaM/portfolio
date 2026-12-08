import type { CollectionEntry } from "astro:content";

/** A project as the page hands it to the island: the entry's data plus its id (also its slug). */
export type Project = CollectionEntry<"projects">["data"] & { id: string };

/** The DOM id of a project's tile link: where its view grows from, and where focus returns. */
export function projectTileId(projectId: string): string {
  return `project-tile-${projectId}`;
}

/** What a project's tile is tinted with: its page colour, or the ink (a neutral grey) without one. */
export function projectTint(project: Project): string {
  return (
    project.palette?.page ?? project.color ?? "var(--color-foreground-default)"
  );
}

/** How much of the project's colour washes its page, and its frost. */
const WASH = "15%";

/**
 * A project's tone, set on its page (as the places set the page's). With a palette, its colours
 * exactly: the page's roles (text, surfaces, borders) and the tone all take them. Otherwise its page
 * washed in its colour, a stronger surface (its header band, its image places) mixed from that, and
 * the strip's fill left in the ink.
 */
export function projectTone(project: Project): React.CSSProperties {
  const { palette } = project;
  if (palette !== undefined) {
    return {
      "--theme-bg-default": palette.page,
      "--theme-bg-default-hover": palette.raised,
      "--theme-bg-secondary": palette.raised,
      "--theme-fg-default": palette.text,
      "--theme-fg-default-hover": palette.secondary,
      "--theme-fg-secondary": palette.secondary,
      "--theme-fg-tertiary": palette.muted,
      "--theme-border-default": palette.border,
      "--theme-border-strong": palette.border,
      "--theme-tone-default": palette.accent,
      "--theme-tone-surface": palette.page,
      "--theme-tone-surface-strong": palette.band,
      "--theme-tone-faint": palette.raised,
      "--theme-tone-border": palette.border,
    };
  }
  const color = project.color ?? "var(--theme-fg-default)";
  const surface = `color-mix(in srgb, ${color} ${WASH}, var(--theme-bg-default))`;
  return {
    "--theme-tone-default": "var(--theme-fg-default)",
    "--theme-tone-surface": surface,
    "--theme-tone-surface-strong": `color-mix(in srgb, ${color} 25%, ${surface})`,
    "--theme-tone-faint": `color-mix(in srgb, ${color} 12%, ${surface})`,
    "--theme-tone-border": `color-mix(in srgb, ${color} 30%, ${surface})`,
  };
}
