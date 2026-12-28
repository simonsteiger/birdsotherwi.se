import { getCollection } from "astro:content";

export type Entry = {
  id: string;
  url: string;
  title: string;
  description: string;
  tags: string[];
  group: string;
  pubDate?: Date;
};

/**
 * Dated entries first, newest to oldest. Undated entries after them, by id.
 */
export function sortEntries(entries: Entry[]): Entry[] {
  return [...entries].sort((a, b) => {
    if (a.pubDate && b.pubDate) return b.pubDate.valueOf() - a.pubDate.valueOf();
    if (a.pubDate) return -1;
    if (b.pubDate) return 1;
    return a.id.localeCompare(b.id);
  });
}

export async function getEntries(): Promise<Entry[]> {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  const notebooks = await getCollection("notebooks", ({ data }) => !data.draft);

  const entries: Entry[] = [
    ...posts.map((post) => ({
      id: post.id,
      url: `/posts/${post.id}`,
      title: post.data.title,
      description: post.data.description,
      tags: post.data.tags,
      group: post.data.group.id,
      pubDate: post.data.pubDate,
    })),
    ...notebooks.map((notebook) => ({
      id: notebook.id,
      url: notebook.data.url,
      title: notebook.data.title,
      description: notebook.data.description,
      tags: notebook.data.tags,
      group: notebook.data.group.id,
      pubDate: notebook.data.pubDate,
    })),
  ];

  return sortEntries(entries);
}
