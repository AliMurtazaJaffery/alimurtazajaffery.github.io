# Ali Murtaza Jaffery — Personal Portfolio

Personal portfolio for **S M Ali Murtaza Jaffery**, hosted on GitHub Pages at
[alimurtazajaffery.github.io](https://alimurtazajaffery.github.io).

## Stack

A small, dependency-free static site — no build step, no framework:

- `index.html` — content and accessible markup (semantic sections, SVG icons, JSON-LD, SEO/OG tags)
- `styles.css` — minimal design system with light/dark themes, responsive layout and subtle reveal animations
- `main.js` — theme toggle, mobile menu, scrollspy, Hong Kong live clock, copy-email toast
- `assets/` — portrait, school logos, `favicon.svg`, `og.jpg`
- `resume.pdf` — résumé served at `/resume.pdf`
- `404.html` — custom not-found page

## Updating content

- **Résumé:** replace `resume.pdf` with your updated PDF (keep the same filename).
- **Experience / education / skills:** edit the relevant section in `index.html`.
- **Social links / email:** update the `mailto:` and social `href`s in `index.html` (and the
  `sameAs` URLs in the JSON-LD block in `<head>`).

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

GitHub Pages publishes this repository directly from the `develope` branch root, so every push
to `develope` deploys the site automatically — no build step or workflow required. Custom domain
`alimurtaza.dev` is no longer used; the site is served from `https://alimurtazajaffery.github.io`.
