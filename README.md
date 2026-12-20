# OrbiLab

Multilingual eSIM catalog website (RU, KZ, ES, EN) with affiliate links to Airalo and Yesim. Portfolio project; the site does not collect personal data and sets no cookies.

Live site: https://orbilab.segamania90.workers.dev

## Features

- Four languages: Russian, Kazakh, Spanish, English — chosen automatically from the browser language
- Catalog of all partner countries with search (diacritic-insensitive, with fallback aliases such as "usa", "uk", "burma", "czechia")
- eSIM installation pages in all four languages
- Responsive header with pinned search field; mobile layout (up to 600 px) with centered logo and four full-width language buttons
- Mascot with figure-8 flight path and drag support
- Affiliate links marked `rel="sponsored"`; short affiliate disclosure in the footer

## Technologies

Only vanilla web technologies, no frameworks or build step:

- HTML
- CSS
- JavaScript
- JSON (`data.json` holds the country list, links, aliases, and translations)

## Running locally

The site is static, but `data.json` is loaded via `fetch`, so opening `index.html` directly from the disk is unreliable. Run a local server in the project folder:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Publishing

Published on Cloudflare Workers. Changes go live automatically after `git push` to the repository (deployed via `npx wrangler deploy --assets=./ --name orbilab`).

## Testing

Known issues and fixes are tracked in [BUGS.md](./BUGS.md).
