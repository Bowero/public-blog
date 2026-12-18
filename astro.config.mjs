// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from "@astrojs/markdown-satteri";

// De blog draait op het eigen domein robinmartijn.nl (ingesteld in GitHub Pages).
export default defineConfig({
  site: 'https://robinmartijn.nl',
  trailingSlash: 'ignore',
  markdown: {
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            backContent: '↩',
            backLabel: 'Terug naar voetnoot {ref}',
            label: 'Aantekeningen',
          },
        },
      },
    }),
  },
});
