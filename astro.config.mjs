// @ts-check
import { defineConfig } from 'astro/config';

// AANNAME: de blog draait op https://bowero.github.io/public-blog/.
// Krijgt de site een eigen domein, zet dan `site` op dat domein en haal `base` weg.
export default defineConfig({
  site: 'https://bowero.github.io',
  base: '/public-blog',
  trailingSlash: 'ignore',
});
