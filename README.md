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
- `assets/js/app.js` — department design systems, newsroom feed, searchable archive and interactive 3D facility
- `data/portfolio.json` — structured archive records and verified project directory
- Journal and credentials sections — development notes, learning records and verified certificate placeholders
- `assets/images/` — favicon and social preview artwork
- `404.html` — custom not-found page

## Content integrity

Only verified work, dates, qualifications, project statuses and achievements should be presented as facts. Add or edit archive records in `data/portfolio.json`; the site loads this structured data at runtime. Commit the change to `main` to publish it through GitHub Pages. Record real progress, failed experiments, pauses and discontinued work with accurate dates and evidence. The archive can be filtered by type, status and department. The project directory can be filtered by engineering department, and each project includes a scope-and-limitations panel. Do not publish private information, credentials, API keys or personal contact details.

## Technical notes

Each department has a distinct accent colour, font treatment, environment palette and profile. The newsroom and archive share the same record source. The project directory is also driven by this file and links to the source repositories, documented capabilities and known limitations. The facility uses Three.js from jsDelivr. If the external module is unavailable or WebGL cannot start, the page presents a static fallback and all departments remain accessible through the HTML controls. GitHub Pages is static hosting; server-side accounts, private admin tools, databases, transactional email and secure form processing require a separate backend.


### Department workspaces
Each department profile includes expandable exploration panels based on its published focus areas. These are navigation and documentation placeholders, not claims that interactive engineering demonstrations are already complete. Add a project record and evidence before presenting a demonstration as operational.

Release note: v1.9.0 adds expandable, department-themed workspace exploration panels. The panels are intentionally labelled as documentation placeholders until real demonstrations and evidence are published.

### Full-screen 3D facility
The facility is a full-bleed, viewport-height section within the normal scrolling homepage. Department buildings are aligned to the shared platform; the initial camera frames the whole campus, while selecting a department moves the camera toward that workspace. Use Reset View to return to the campus overview. The scene remains an evolving stylised model rather than a photorealistic facility.


### Sculpted facility layout and direct department information
Release note: v1.11.0 replaces the plain rectangular platform with a shaped campus footprint and adds a live information panel inside the 3D scene. Selecting a department building updates its mission and focus areas in the scene; the full profile remains available in the department section below. The model remains a stylised procedural prototype, not a photorealistic facility.


### Open central courtyard
Release note: v1.12.0 removes the oversized transparent atrium box and its rectangular wireframe. The centre is now an open circular courtyard with low-profile paving and a subtle perimeter ring. The central feature remains a stylised procedural 3D element.
