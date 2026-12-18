// @ts-check
import { defineConfig } from 'astro/config';

// De blog draait op het eigen domein robinmartijn.nl (ingesteld in GitHub Pages).
export default defineConfig({
  site: 'https://robinmartijn.nl',
  trailingSlash: 'ignore',
});
