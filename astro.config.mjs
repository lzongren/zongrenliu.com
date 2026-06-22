import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";

export default defineConfig({
  site: "https://zongrenliu.com",
  output: "static",
  markdown: {
    processor: unified({
      gfm: true,
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "append",
            properties: {
              className: ["heading-anchor"],
              ariaHidden: "true",
            },
            content: {
              type: "text",
              value: "#",
            },
          },
        ],
      ],
    }),
    shikiConfig: {
      theme: "css-variables",
    },
  },
});
