# Ali Murtaza Jaffery — Personal Portfolio

Personal portfolio for **S M Ali Murtaza Jaffery**, hosted on GitHub Pages at
[alimurtazajaffery.github.io](https://alimurtazajaffery.github.io).

## Stack

A small, dependency-free static site — no build step, no framework:

- `index.html` — home: intro, about and facts
- `career.html` — experience, education (with logos), certification and skills
- `projects.html` — project cards linking to each project's detail page
- `projects/garmin-vitals.html` — **Garmin Vitals** detail page with highlights and screenshots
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
- **Projects:** `projects.html` is a grid of project cards. Each card is one
  `<article class="project-card reveal">` block linking to a detail page. To add a project:
  1. Create `projects/<slug>.html` by copying `projects/garmin-vitals.html` and updating its
     title, meta tags, text, screenshots and GitHub link. Detail pages use `../` paths for
     shared assets (`../styles.css`, `../resume.pdf`, `../assets/...`).
  2. Put new images in `assets/projects/<slug>/` and reference them from the detail page as
     `../assets/projects/<slug>/...`.
  3. In `projects.html`, copy the Garmin Vitals card block, paste it inside `.project-grid`,
     and update its `href` (to `projects/<slug>.html`), cover image, meta, title and
     description. Cards automatically flow into 3 columns on desktop, 2 on tablet and 1 on
     mobile.
  4. Add the new detail URL to `sitemap.xml`.
- **Last updated date:** each page's footer has a `Last updated:` date — bump it when you
  change content.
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
