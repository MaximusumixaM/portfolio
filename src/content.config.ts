import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { parse } from "yaml";

/**
 * Reads a YAML list numbering each entry by its place in the file (`order`), since the file loader
 * hands entries back by id; these lists are meant to read in the order they're written.
 */
function parseInFileOrder(text: string): Record<string, unknown>[] {
  const parsed: unknown = parse(text);
  if (!Array.isArray(parsed)) throw new Error("Expected a YAML list");
  const entries: unknown[] = parsed;
  return entries.map((entry, order) => {
    if (typeof entry !== "object" || entry === null) {
      throw new Error(`Expected entry ${String(order)} to be an object`);
    }
    return { ...entry, order };
  });
}

/** A YAML list file whose entries keep the order they're written in. */
function orderedFile(path: string) {
  return file(path, { parser: parseInFileOrder });
}

// Stops on the About journey, one file per country; `order` sets the route round the globe.
const chapters = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/chapters" }),
  schema: z.object({
    order: z.number().int(),
    place: z.object({
      /** "City, Province/State, Country" — the heading the place is listed under. */
      label: z.string(),
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    /** Where the zoomed view centres, when it shouldn't be the place itself (e.g. so a coastal city's country shows). */
    focus: z
      .object({
        lat: z.number().min(-90).max(90),
        lng: z.number().min(-180).max(180),
      })
      .optional(),
    /** ISO 3166-1 alpha-3, matching the globe's country and province data. */
    countryCode: z.string().length(3),
    /** ISO 3166-2 of the province/state the place is in, which the globe highlights. */
    regionCode: z.string(),
    theme: z.enum(["canada", "sweden", "germany", "boston"]),
    text: z.string(),
  }),
});

// The Experience tab: work, awards and skills, each a list in one file, read in file order.
const work = defineCollection({
  loader: orderedFile("src/content/experience/work.yaml"),
  schema: z.object({
    /** Its place in the file (set by the loader). */
    order: z.number().int(),
    role: z.string(),
    organisation: z.string(),
    place: z.string(),
    /** As shown, e.g. "2019 – 2021". */
    years: z.string(),
  }),
});

const awards = defineCollection({
  loader: orderedFile("src/content/experience/awards.yaml"),
  schema: z.object({
    /** Its place in the file (set by the loader). */
    order: z.number().int(),
    title: z.string(),
    issuer: z.string(),
    description: z.string(),
    /** As shown, e.g. "June 2015". */
    date: z.string(),
  }),
});

const skills = defineCollection({
  loader: orderedFile("src/content/experience/skills.yaml"),
  schema: z.object({
    /** Its place in the file (set by the loader). */
    order: z.number().int(),
    name: z.string(),
    /** The subsection it's listed under (e.g. "Design", "Video production"), in file order. */
    group: z.string(),
    /** A logo, as a path under `public/` (e.g. "/skills/figma.svg"). */
    icon: z.string().optional(),
    /** The tool's own colour (a hex), washed faintly into its badge. */
    tint: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i)
      .optional(),
  }),
});

// The selected work, one file per project; `order` sets its place in the grid.
const hex = z.string().regex(/^#[0-9a-f]{6}$/i);

const projects = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/projects" }),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    /** `feature` takes a bigger block of the grid (Tulip). */
    tile: z.enum(["feature", "standard"]).default("standard"),
    tags: z.array(z.string()),
    /** The project's own colour (a hex): its page's wash. None keeps it neutral. */
    color: hex.optional(),
    /** A brand's own colours, used exactly as they are (no mixing), in either system scheme (Tulip). */
    palette: z
      .object({
        page: hex,
        /** Its header band and image places. */
        band: hex,
        /** Tags and the progress strip's track. */
        raised: hex,
        text: hex,
        secondary: hex,
        muted: hex,
        border: hex,
        /** The progress strip's fill. */
        accent: hex,
      })
      .optional(),
    summary: z.string(),
    /** The project's parts, in reading order: the page's spreads and its progress strip. */
    sections: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
  }),
});

// About's Videos tab: sections in order (Snacklads, project videos, …), each with its videos.
const videoSections = defineCollection({
  loader: orderedFile("src/content/videos.yaml"),
  schema: z.object({
    /** Its place in the file (set by the loader). */
    order: z.number().int(),
    title: z.string(),
    description: z.string().optional(),
    /** The channel the section's videos live on: linked beside the title, its avatar by the description. */
    channel: z
      .object({
        platform: z.enum(["youtube", "vimeo"]),
        url: z.url(),
        /** A path under `public/`. */
        avatar: z.string().optional(),
      })
      .optional(),
    videos: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        /** The number in the video's Vimeo URL; without one it shows as a placeholder. */
        vimeoId: z.string().regex(/^\d+$/).optional(),
      }),
    ),
  }),
});

export const collections = {
  chapters,
  projects,
  work,
  awards,
  skills,
  videoSections,
};
