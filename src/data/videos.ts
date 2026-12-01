import { getCollection } from "astro:content";

import type { VideoSections } from "@/components/app/about/videos";

/** The Videos tab's sections, in file order. Server-side: pages load them and hand them to the island. */
export async function loadVideoSections(): Promise<VideoSections> {
  return (await getCollection("videoSections"))
    .map(({ id, data }) => ({ id, ...data }))
    .sort((a, b) => a.order - b.order);
}
