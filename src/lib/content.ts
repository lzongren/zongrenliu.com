import { getCollection, type CollectionEntry } from "astro:content";

export type Article = CollectionEntry<"writing">;
export type ResearchProgram = CollectionEntry<"research">;

export async function getPublishedArticles(): Promise<Article[]> {
  const articles = await getCollection("writing", ({ data }) => !data.draft);

  return articles.sort(
    (a, b) =>
      b.data.publicationDate.getTime() - a.data.publicationDate.getTime(),
  );
}

export async function getResearchPrograms(): Promise<ResearchProgram[]> {
  const programs = await getCollection("research");

  return programs.sort((a, b) => {
    const aDate = a.data.updatedDate?.getTime() ?? 0;
    const bDate = b.data.updatedDate?.getTime() ?? 0;

    return bDate - aDate;
  });
}

export function getReadingTime(body = ""): string {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 225));

  return `${minutes} min read`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function absoluteUrl(path: string, origin: string): string {
  return new URL(path, origin).toString();
}

export function stripTrailingSlash(path: string): string {
  if (path === "/") {
    return path;
  }

  return path.replace(/\/$/, "");
}
