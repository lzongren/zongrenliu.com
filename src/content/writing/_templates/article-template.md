---
title: Article Title
description: A precise one-sentence summary for indexes, RSS, and metadata.
publicationDate: 2026-01-01
updatedDate: 2026-01-02
draft: true
canonicalUrl: https://example.com/canonical-article-url
tags:
  - Reliable agents
  - Evaluation
series: Optional Series Name
coverImage: /og/default.png
repositoryUrl: https://github.com/example/repository
installationUrl: https://github.com/example/repository#installation
projectStatusUrl: https://github.com/example/repository#status
datasetUrl: https://example.com/dataset
---

This template lives under `_templates` and is marked `draft: true`, so it is
validated by the writing schema but never appears in production routes, indexes,
RSS, or the sitemap. Copy it to `src/content/writing/my-slug.md` when starting a
real article, and set `draft: false` only when the piece is ready to publish.

## Supported Markdown

### Code

```ts
type Result = {
  taskId: string;
  passed: boolean;
  interventionCount: number;
};
```

### Table

| Dimension    | Example               |
| ------------ | --------------------- |
| Task outcome | Passing tests         |
| Reliability  | Repeated tool success |

### Figure

<figure>
  <pre><code>task -> patch -> tests -> review</code></pre>
  <figcaption>Use captions for diagrams, traces, screenshots, and result tables.</figcaption>
</figure>

### Blockquote

> Use short quotations sparingly and attribute them when needed.

Footnotes are supported through GitHub-flavored Markdown.[^example]

[^example]: This is a footnote example.
