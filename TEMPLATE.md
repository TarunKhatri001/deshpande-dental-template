# Reusable Dental-Clinic Website Template

This is a clone-per-business, statically-exported Next.js website template.
Each business gets its own clone of the repository with one active business
configuration, one CMS-managed content file, one asset folder, and one
deployment.  There is no runtime multi-tenancy or build-time business
switching.

## 1. Architecture

- **Next.js 16** (App Router) with static export (`output: "export"`).
- **JavaScript + JSDoc** — no TypeScript.
- **Tailwind CSS v4** (`@tailwindcss/postcss` and `@tailwindcss/typography`).
- **Decap CMS** (Netlify CMS fork) for editing `src/data/websiteData.json`.
- **Single config file:** `src/config/business.js` — validated at build time.

**Data flow:** server components read the config and the content file at
build time and pass only the required data as props to client components.
Client components never import environment-selection logic directly.

## 2. New-Business Setup

1. **Clone the repository** (one clone per business).
2. `npm install`
3. Edit `src/config/business.js` — this is the **one file** that defines
   business identity, contact details, navigation, SEO infrastructure,
   theme colours and feature flags (see §3 below).
4. Replace `src/app/favicon.ico` with the business favicon.
5. Replace `public/assets/uploads/logo.webp`, `logo-bw.png` (footer) and
   `logo-og.jpg` (Open Graph 1200×630) with business branding assets.
6. Swap other business-specific images in `public/assets/uploads/`.
7. Edit content via Decap CMS (or by hand-editing
   `src/data/websiteData.json`).
8. `npm run build` — validate that all pages generate successfully.
9. Deploy the static output (`out/` directory) to any static host.

## 3. Business Config Reference (`src/config/business.js`)

All properties are documented with JSDoc typedefs in
`src/config/business.types.js`.  Key sections:

| Section | Purpose |
|---|---|
| `identity` | Name, suffix, city, locale, copyright holder, taglines |
| `branding` | Logo + monochrome footer logo (`src` and `alt`) |
| `contact` | Phone (display + tel-link format), WhatsApp digits |
| `hours` | Display string, 24h opens/closes, day-of-week array |
| `social` | Array of `{ platform, url }` entries |
| `navigation` | `header` and `footer` link arrays |
| `seo` | Infrastructure SEO — site URL, site name, OG image |
| `localSeo` | Local-business JSON-LD values (schema type, address, geo) |
| `theme` | Seven business-brand colours (hex values) |
| `features` | Presentation flags (see §8) |
| `credits` | Footer attribution (label + URL) |

## 4. Hybrid SEO Source-of-Truth

- **Business config owns:** domain, site name, Open Graph image/alt, locale,
  and local-business structured-data values.
- **`websiteData.json` owns:** editable SEO copy — default title/description/
  keywords and per-entity SEO fields inside services, blogs, branches, and
  machines.

The legacy `siteMetadata.siteUrl` and `siteMetadata.ogImage` fields remain in
the CMS content file but are **non-authoritative** for the live site.  All
infrastructure consumers read from the business config instead.

## 5. Content Reference (`src/data/websiteData.json`)

Editable sections and the CMS managed by Decap CMS:

- `heroSlider`, `hero`, `services`, `doctors`, `machines`, `testimonials`
- `blogs`, `branches` (includes `mapsUrl` for Google Maps links)
- `cases`, `clinicInfo`, `journey`, `aboutGallery`
- `aboutHeroSlider` (badge text + slide images)
- `gallery`, `journals`
- `privacyPolicy`, `termsAndConditions`

Each service, blog, branch and machine entry supports its own SEO block
(`metaTitle` / `metaDescription`).

## 6. Assets

- `public/assets/uploads/` — all business media (images, videos).
- Expected logo variants: `logo.webp` (header), `logo-bw.png` (footer),
  `logo-og.jpg` (OG 1200×630).
- Favicon: replace `src/app/favicon.ico` per business.

## 7. Decap CMS

- Access the admin at `/admin/index.html`.
- The CMS writes to `src/data/websiteData.json` and uses
  `public/assets/uploads/` as its media folder.
- Backend is `git-gateway` (works with Netlify Identity or a local proxy).
- Locally, `local_backend: true` is set — run `npx decap-server` to test.

Additive fields (Phase 3):
- `branches[].mapsUrl` — Google Maps directions URL for each branch.
- `aboutHeroSlider` — badge text + slides array for the About page slider.

All existing fields remain unchanged.

## 8. Theme Customisation

Seven brand colours are configurable in `business.theme.colors`:

- `primary` (#00B7FF), `secondary` (#11CAB7)
- `ink` (#08303E), `inkHeading` (#082F3E), `inkDark` (#02161e)
- `accent` (#1D7A8C), `highlight` (#ffd166)

All other brand-palette colours used in gradients, shadows, and decorative
elements are template-level constants in `src/app/globals.css`.  They can be
changed there but are not intended for per-business branding.

## 9. Feature Flags

`business.features` supports 15 boolean flags.  They control:

- **Navigation visibility** (header + footer menu links).
- **Homepage section visibility** (sliders, grids, CTA sections).
- **Footer section visibility** (CTA banner, credits line).
- **Sitemap inclusion**.

**Important:** flags do NOT delete static route files, prevent static
generation, or provide access control.  Disabling a flag only hides the
corresponding presentation and discovery surfaces.

Full list of flags: `services`, `doctors`, `machines`, `branches`,
`cases`, `testimonials`, `blog`, `gallery`, `journals`, `journey`,
`whatsappButton`, `footerCta`, `credits`, `privacyPage`, `termsPage`.

## 10. Validation

Before deploying:

- `npm run lint` — expect pre-existing warnings (the template ships with
  legacy `<img>` and React hook warnings that are not yet addressed).
- `npm run build` — must generate all expected static pages.
- Review responsive layout at 390px and 1440px.
- Check internal links, telephone links, WhatsApp links, social links.
- Inspect `<title>`, `<meta>`, OG tags, Twitter tags, canonical URLs,
  `robots.txt`, `sitemap.xml`, and the home-page JSON-LD block.
- Verify the CMS admin loads at `/admin/index.html`.

## 11. Deployment

The build produces a fully static `out/` directory.  Deploy it to any
static hosting provider (Netlify, Vercel, Cloudflare Pages, AWS S3, etc.).
Serve `robots.txt` and `sitemap.xml` from the site root.

## 12. Known Limitations and Non-Goals

- No runtime multi-business switching.  One clone = one business.
- No automatic route deletion through feature flags.
- No CMS replacement — Decap CMS is the content-editing tool.
- JavaScript/JSDoc rather than TypeScript.
- Legacy `<img>` usage (not `<Image />`) — template ships as-is.
- `/branches` and `/machines` have no index pages (only detail routes).

---

*Generated during the template-refactor project.  For updates, consult the
repository's commit history.*