import { getCollection } from "astro:content";

import type { Experience } from "@/components/app/about/experience";

/** A list's entries in file order, each as its data plus its id. */
function inFileOrder<Data extends { order: number }>(
  entries: readonly { id: string; data: Data }[],
): (Data & { id: string })[] {
  return entries
    .map(({ id, data }) => ({ id, ...data }))
    .sort((a, b) => a.order - b.order);
}

/** The Experience tab's lists, in file order. Server-side: pages load them and hand them to the island. */
export async function loadExperience(): Promise<Experience> {
  const [work, awards, skills] = await Promise.all([
    getCollection("work"),
    getCollection("awards"),
    getCollection("skills"),
  ]);
  return {
    work: inFileOrder(work),
    awards: inFileOrder(awards),
    skills: inFileOrder(skills),
  };
}
