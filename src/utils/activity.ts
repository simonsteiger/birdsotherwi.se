import { getCollection, type CollectionEntry } from "astro:content";

export async function getActivitiesNewestFirst(): Promise<CollectionEntry<"activity">[]> {
  const activities = await getCollection("activity");
  return activities.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
