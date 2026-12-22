# Ali Murtaza Jaffery — Personal Portfolio

Personal portfolio for **S M Ali Murtaza Jaffery**, hosted on GitHub Pages at
[alimurtazajaffery.github.io](https://alimurtazajaffery.github.io).

## Stack

A small, dependency-free static site — no build step, no framework:

- `index.html` — home: intro, about and facts
- `career.html` — experience, education (with logos), certification and skills
- `projects.html` — repeatable project entries, starting with **Garmin Vitals** and its screenshots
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
- **Projects:** edit `projects.html`. Each project is one `<article class="project reveal">` block inside
  `.project-list`; the spacing and divider between projects are automatic. To add a project, copy the
  Garmin Vitals `<article>…</article>` block and paste it below the existing one, then update:
  1. the article `id` and `aria-labelledby`, and give its `<h2>` a unique `id`;
  2. the kicker, title, summary, highlights, links and technology chips;
  3. the screenshots inside `.gallery` (or delete the gallery if the project has no images).

  Put each project's images in its own folder, e.g. `assets/projects/my-project/shot-1.jpg`, and
  repeat `<figure>` blocks inside its `.gallery` — the gallery automatically switches from two
  columns on desktop to one column on mobile.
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
