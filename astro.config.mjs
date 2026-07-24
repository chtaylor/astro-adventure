// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

import astroRelatedContent from "@philnash/astro-related-content";

export default defineConfig({
  site: "https://www.chrisryantaylor.com",
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    mdx(),
    astroRelatedContent({
      artifactDir: ".astro-related-content",
      collections: [{ collection: "blog" }],
      generation: {
        limit: 3,
      },
    })
  ],
  redirects: {
    "/": "/blog",
  }
});
