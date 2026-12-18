# Blog

Persoonlijke blog, gebouwd met [Astro](https://astro.build) en gehost op GitHub Pages.

Live: https://robinmartijn.nl/

## Lokaal draaien

Vereist Node.js 22.23 of nieuwer.

```sh
npm install
npm run dev       # http://localhost:4321/ (concepten zichtbaar)
npm run build     # bouwt de site naar dist/
npm run preview   # bekijk de gebouwde site
```

## Een post schrijven

1. Kopieer `src/content/posts/_template.md` naar `src/content/posts/<slug>.md`.
   De bestandsnaam wordt de URL: `mijn-post.md` wordt `/posts/mijn-post/`.
2. Vul de frontmatter in:

   | Veld          | Verplicht | Uitleg                                                     |
   | ------------- | --------- | ---------------------------------------------------------- |
   | `title`       | ja        | Titel van de post                                          |
   | `date`        | ja        | Publicatiedatum, `JJJJ-MM-DD`                              |
   | `description` | nee       | Korte samenvatting voor RSS en zoekmachines                |
   | `tags`        | nee       | Lijst met tags, bijvoorbeeld `[onderwijs, ict]`            |
   | `draft`       | nee       | `true` = alleen zichtbaar bij `npm run dev`, niet live     |

3. Schrijf de inhoud in Markdown onder de frontmatter.
4. Commit en push naar `main`. De site wordt automatisch opnieuw gepubliceerd.

Bestanden die met `_` beginnen worden niet als post gepubliceerd.

## Structuur

```
src/
  content/posts/      Markdown-posts (+ _template.md)
  content.config.ts   Schema van de frontmatter
  layouts/            Paginalayout
  components/         Herbruikbare onderdelen
  pages/              Routes: home, posts, tags, rss.xml
  styles/global.css   Opmaak
  consts.ts           Sitetitel en omschrijving
astro.config.mjs      Site-URL (eigen domein)
.github/workflows/    Deploy naar GitHub Pages
```

## Publiceren

Elke push naar `main` start `.github/workflows/deploy.yml`, die de site bouwt en op GitHub Pages zet.
Eenmalig nodig: zet in de repo onder **Settings → Pages → Build and deployment → Source** de bron op **GitHub Actions**.

Het eigen domein (robinmartijn.nl) staat in de Pages-instellingen; een `public/CNAME` is niet nodig omdat de site via Actions wordt gedeployed. Verander je ooit van domein, pas dan `site` aan in `astro.config.mjs`.
