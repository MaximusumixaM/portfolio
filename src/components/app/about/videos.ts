import type { CollectionEntry } from "astro:content";

/** One section of the Videos tab as the page hands it to the island: its data plus its id. */
export type VideoSection = CollectionEntry<"videoSections">["data"] & {
  id: string;
};

export type VideoSections = readonly VideoSection[];
