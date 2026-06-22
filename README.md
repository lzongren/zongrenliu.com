# Zongren Liu

Personal technical website and publishing system for `https://zongrenliu.com`.

The site positions Zongren Liu around reliable AI agents, developer systems, open-weight model evaluation, local-first AI systems, practical AI infrastructure, open-source engineering, and technical writing. It deliberately avoids invented biography, affiliations, metrics, publications, contact links, or project claims.

## Technology

- Astro with static output
- TypeScript
- Markdown content collections for research and writing
- A typed project data source in `src/data/projects.ts`
- Minimal client-side JavaScript for the theme control
- GitHub Actions deployment to GitHub Pages

## Local Setup

```sh
npm install
npm run dev
```

Useful scripts:

```sh
npm run format:check
npm run lint
npm run check
npm run build
npm run preview
```

## Content Structure

- `src/data/site.ts` holds personal positioning, work themes, contact/social placeholders, and internal content TODOs.
- `src/content/research/` holds research programs and reports.
- `src/content/writing/` holds published article source files.
- `src/data/projects.ts` is the single typed project source.
- `src/content/writing/_templates/article-template.md` demonstrates article front matter and Markdown features without being included in production.

## Publish An Article

1. Copy `src/content/writing/_templates/article-template.md` to `src/content/writing/my-article-slug.md`.
2. Replace the front matter with real values.
3. Keep `draft: true` until the article is ready.
4. Set `draft: false` to publish.
5. Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm run build`.

Draft articles are excluded from generated article routes, indexes, RSS, and sitemap output.

## Add Research

Add a Markdown file under `src/content/research/`. The content schema supports summary, status, dates, research questions, methodology, results, limitations, repositories, datasets, demos, related articles, and citation information. Omit fields until real information exists.

## Add A Project

Add a typed entry to `src/data/projects.ts`. Do not add a project unless the name, summary, status, and any links are real. Featured projects appear on the homepage only when `featured: true`.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the static Astro site and deploys it with the official Astro/GitHub Pages Actions path. Pull requests run validation through `.github/workflows/ci.yml` without deploying.

See `DEPLOYMENT.md` for the custom-domain and GitHub Pages setup steps that require repository admin access and DNS provider access.
