# Bruno Moralewski — Engineering Portfolio

An evolving personal engineering portfolio hosted on GitHub Pages.

## Local preview

This is a static website. Open `index.html` directly for the basic interface, or run a local static server from the repository root for module loading and the interactive Three.js facility.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

1. Open **Settings → Pages** in this repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push changes to `main`; the workflow will publish the site.

Published address: https://brunonim123.github.io/portfolio/

## Structure

- `index.html` — homepage and portfolio sections
- `assets/css/styles.css` — shared visual foundation and responsive styles
- `assets/js/app.js` — department data, archive search and interactive 3D facility
- `assets/images/` — favicon and social preview artwork
- `404.html` — custom not-found page

## Content integrity

Only verified work, dates, qualifications, project statuses and achievements should be presented as facts. Add new archive records to the data source in `assets/js/app.js` until a dedicated content workflow is introduced. Do not publish private information, credentials, API keys or personal contact details.

## Technical notes

The facility uses Three.js from jsDelivr. If the external module is unavailable or WebGL cannot start, the page presents a static fallback and all departments remain accessible through the HTML controls. GitHub Pages is static hosting; server-side accounts, private admin tools, databases, transactional email and secure form processing require a separate backend.
