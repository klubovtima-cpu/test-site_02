# Halstead Nail Bar

Single-page marketing site for Halstead Nail Bar (Bridge Street, Halstead, Essex), built with static HTML5, Tailwind CSS, and vanilla JS.

## Development

```bash
npm install
npm run watch:css   # rebuilds dist/output.css on change
```

Open `index.html` directly in a browser, or serve the folder with any static file server.

## Production build

```bash
npm run build:css   # compiles + minifies dist/output.css
```

`dist/output.css` is committed so the site works without a build step once deployed.

## Before publishing

See the `TODO (OWNER)` comments in `index.html` and `privacy.html` for placeholders that must be filled in with real data: prices, photos, testimonials, contact email, Instagram handle, Facebook link, and Google Maps embed.
