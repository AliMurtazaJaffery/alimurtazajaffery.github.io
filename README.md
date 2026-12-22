# Ali Murtaza Jaffery — Personal Portfolio

Personal portfolio for **S M Ali Murtaza Jaffery**, hosted on GitHub Pages at
[alimurtazajaffery.github.io](https://alimurtazajaffery.github.io).

## Stack

A small, dependency-free static site — no build step, no framework:

- `index.html` — home: intro, about, facts and links to the other pages
- `career.html` — experience, education (with logos), certification and skills
- `projects.html` — projects, including **Garmin Vitals** with screenshots
- `contact.html` — contact details and copy-email button
- `styles.css` — minimal design system with light/dark themes, responsive layout and subtle reveal animations
- `main.js` — theme toggle, mobile menu, Hong Kong live clock, copy-email toast
- `assets/` — portrait, school logos, project screenshots, `favicon.svg`, `og.jpg`
- `resume.pdf` — résumé served at `/resume.pdf`
- `404.html` — custom not-found page
- `robots.txt`, `sitemap.xml`

## Updating content

- **Résumé:** replace `resume.pdf` at the repository root with your updated PDF (keep the same filename).
- **Experience / education / skills:** edit `career.html`.
- **Projects:** edit `projects.html` and add images under `assets/projects/`.
- **Social links / email:** update the `mailto:` and social `href`s in every page's header/footer
  (and the `sameAs` URLs in the JSON-LD block in `index.html`).

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

GitHub Pages publishes this repository directly from the `develope` branch root, so every push
to `develope` deploys the site automatically — no build step or workflow required. Custom domain
`alimurtaza.dev` is no longer used; the site is served from `https://alimurtazajaffery.github.io`.
