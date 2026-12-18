// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// De blog draait op het eigen domein robinmartijn.nl (ingesteld in GitHub Pages).
export default defineConfig({
  site: 'https://robinmartijn.nl',
  trailingSlash: 'ignore',
  markdown: {
    // Voetnoten ([^1]) staan standaard aan; hier alleen Nederlandse labels.
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            label: 'Voetnoten',
            backLabel: (n) => `Terug naar verwijzing ${n}`,
          },
        },
      },
    }),
  },
});
