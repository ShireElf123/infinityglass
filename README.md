# Infinity Auto Glass & Parts

Static Vite website: https://infinity-auto-glass-parts.vercel.app/

Business location: **Gauteng**. Mobile fitting enquiries are welcome across **Gauteng and surrounding areas**. Availability is confirmed directly for each vehicle and location.

## Development and production build

```sh
npm ci
npm run dev -- --host 0.0.0.0
npm run lint:html
npm run typecheck
npm run build
npm run preview -- --host 0.0.0.0 --port 4173
```

`predev` / `prebuild` copy approved source photographs into ignored `public/assets/`. **Do not edit the generated copies.** The original `assets/hero-workshop.webp` remains the desktop/social image; its mobile derivatives remain responsive sources. No photographs are downloaded at build time.

Vite bundles the CSS and small feature modules, then `scripts/render-routes.mjs` generates nine real HTML pages, `robots.txt` and `sitemap.xml` in `dist/`. Deploy **the complete `dist` output**, not the source HTML and not a serverless HTML wrapper. `vercel.json` explicitly selects Vite, the build command and static output. No catch-all SPA rewrite is needed. Other static hosts must serve directory `index.html` pages.

Public paths: `/`, `/find-glass/`, `/services/`, `/fleet/`, `/work/`, `/faq/`, `/contact/`, `/privacy/`, `/terms/`. Old `#route` links remain compatible and become canonical paths. Regular links also work without JavaScript. Without JavaScript, enquiry forms are hidden with direct phone/WhatsApp alternatives (no accidental GET submission of private fields).

## Client logo

The header/footer use the supplied full infinity wordmark and tagline, not recreated text. `assets/brand/infinity-logo-original.jpg` preserves the upload unchanged. `infinity-logo.webp` is a cropped, background-cleaned web derivative (1043×248); CSS preserves its aspect ratio and reserves its space. Header sizes adapt to mobile/tablet, with a larger full logo in the footer. The asset-preparation hook serves it from the existing same-origin static output. `tests/brand-check.mjs` checks asset decoding, accessible home links, sizing and navigation overlap at eight widths.

## Architecture

- `index.html`: existing semantic views, approved artwork and inert authored UI templates; no executable inline application script or large inline stylesheet.
- `src/main.ts`: explicit, single feature initialisation pipeline.
- `src/features/`: navigation/history/metadata; finder wizard; contact/fleet enquiry; product-photo fallbacks; vehicle suggestions/equipment/live summary; native gallery dialog; frame-batched scroll chrome.
- `src/lib/`: authored template cloning, native validation and fixed-recipient WhatsApp URL helpers.
- `src/data/`: shared route metadata/canonical origin and existing FAQ schema.
- `src/styles.css`: ordered imports; `src/styles/`: tokens, global component rules and focused hero/catalogue/gallery/contrast/responsive refinements. The original cascade order is retained deliberately; this is not a visual rebuild.
- `scripts/`: asset preparation and static-route build.
- `vercel.json`: static build, trailing-slash routing and production security headers/CSP. If changing an external image/font host, review this policy too.

No application-framework migration or new runtime dependency. The unused `lucide` dependency was removed; approved icons remain inline SVG. Legacy extracted modules stay JavaScript; TypeScript checks the entry and opted-in JSDoc helper, **not every legacy DOM expression**.

## Glass guide rollback

The guide precision polish has a pre-change snapshot and safe revert instructions in `backups/glass-guide-38a8e58/README.md`. The original photo and SVG pane anchors remain untouched. `tests/guide-check.mjs` verifies all diagram/category selections, consistent names, non-overlapping labels, keyboard activation and door-position options. Its screenshots intentionally block unavailable external media and are not evidence of arrow-to-pane accuracy over the real photo.

## Automated regression checks

Against the built site running on port 4173:

```sh
npx playwright install chromium
BASE_URL=http://localhost:4173 npm run test:browser
npx html-validate 'dist/**/*.html'
```

`CHROMIUM_EXECUTABLE_PATH` optionally selects an installed browser. Existing suites default to dev port 5173; `phase2-check.mjs` requires a production build and defaults to 4173. Set `BASE_URL` for a consistent full run. Screenshots go to ignored `test-results/`.

See [PHASE2.md](PHASE2.md) for executed checks, visual preservation, performance changes and limitations. Third-party photographs/logos/fonts remain external and are blocked during deterministic local tests. All owned images in the new integration suite must really load from the built server; they are not mocked. Tests prepare URLs but do not send enquiries.

## Content and service boundaries

Vehicle suggestions are curated conveniences, not a fitment/stock database. Forms prepare WhatsApp text for the visitor to review and send; there is no upload, booking, pricing, database or submission backend. Compatibility, availability, quote and fitting details require direct business confirmation. No invented reviews, ratings, hours or street address. Owner/legal approval of the existing privacy/terms wording remains necessary.

### Desktop hero and readable header lockup

The desktop hero remains full bleed from 1101px upward. The original bright 1600×900 photograph fills the viewport width, with a wider, shallower white copy card tucked into the lower-left. Protected source-photo regions keep the technicians’ heads/shoulders and working arms clear of the card. The lower body/bonnet may sit behind the card; this is intentional, not a claim of a completely unobstructed photograph. No dimming, filters or replacement image. Between 761–1100px the whole image sits above the copy; the existing mobile hero is retained.

The header and footer use the original full client logo, including its small built-in tagline. The separate desktop HTML tagline and cropped desktop source were reverted at the owner's request; hero styling remains unchanged. `tests/desktop-presentation-check.mjs` checks full-bleed geometry, protected upper-body subject areas, lower-left card placement, original full logo and navigation at 12 tablet/desktop widths through 2560px. Pre-change CSS and rollback notes: `backups/desktop-hero-134fe0c/`.

### Canonical production domain

The canonical business origin is `https://www.infinityautoglass.co.za`. `src/data/routes.js` supplies `SITE_URL` to both `scripts/render-routes.mjs` (static metadata, page JSON-LD, robots and nine sitemap entries) and `src/features/navigation.js` (metadata during client navigation). `index.html` also carries the matching fallback metadata and AutoRepair business JSON-LD. Domain assignment alone does not rewrite these build-time URLs. There is no SITE_URL environment-variable override; never substitute a preview/deployment hostname here.

The existing Vercel project has verified www/apex domains, with the apex configured to redirect to www (308). DNS, nameservers and verification TXT records must remain untouched. `vercel.json` preserves the Vite/dist build and trailing-slash routing. During this audit, the promoted production deployment came from `arena/3210f447-infinityglass`, not GitHub's older `main`; automatic Git deployment creation was disabled. Confirm the project's current promoted target and source SHA before any future deployment rather than assuming a branch from its name.

`tests/seo-domain-check.mjs` uses an explicit custom-domain expectation (not the shared constant) across all nine static pages, client navigation, canonical/OG/Twitter metadata, business/page schemas, valid XML sitemap and robots. Local checks are not a substitute for raw live HTTPS/header checks after deployment.
