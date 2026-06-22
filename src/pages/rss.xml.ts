import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { siteConfig } from "@data/site";
import { getPublishedArticles } from "@lib/content";

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();

  return rss({
    title: `${siteConfig.name} - Writing`,
    description: siteConfig.description,
    site: context.site ?? siteConfig.origin,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.publicationDate,
      link: `/writing/${article.id}/`,
    })),
  });
}
