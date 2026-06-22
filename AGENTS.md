# AGENTS.md

Guidance for future Codex work in this repository:

- Preserve the restrained minimalist technical-publication visual language.
- Never fabricate biographical details, employers, titles, degrees, affiliations, publications, talks, awards, contact links, project results, or research findings.
- Keep personal positioning, URLs, and internal content TODOs centralized in `src/data/site.ts`.
- Put new writing in `src/content/writing/` and keep drafts marked with `draft: true` until publication.
- Put research programs and reports in `src/content/research/`.
- Put project entries in the typed source `src/data/projects.ts`.
- Maintain semantic HTML, visible focus states, responsive layouts, and WCAG 2.2 AA fundamentals.
- Prefer chronological lists, thin rules, serif page/article titles, monospace metadata, and careful long-form typography over landing-page sections, decorative graphics, boxed cards, or marketing calls to action.
- Run `npm run format:check`, `npm run lint`, `npm run check`, and `npm run build` before finishing.
- Avoid new dependencies unless they materially improve the site.
- Keep the site statically deployable on GitHub Pages with no repository-path base URL for `https://zongrenliu.com`.
