import { siteConfig } from "@data/site";
import {
  absoluteUrl,
  getPublishedArticles,
  getResearchPrograms,
} from "@lib/content";

function xmlEscape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const articles = await getPublishedArticles();
  const researchPrograms = await getResearchPrograms();
  const paths = [
    "/",
    "/research/",
    "/writing/",
    "/projects/",
    "/about/",
    ...researchPrograms.map((program) => `/research/${program.id}/`),
    ...articles.map((article) => `/writing/${article.id}/`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${xmlEscape(absoluteUrl(path, siteConfig.origin))}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
